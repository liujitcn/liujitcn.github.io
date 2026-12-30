import { execFileSync, spawnSync } from 'node:child_process'

const tagPattern = /^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/
const branchRef = 'refs/heads/main'
const tagRef = 'refs/tags/'
const readGit = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

function run(command, ...args) {
  const { status, error } = spawnSync(command, args, { stdio: 'inherit' })
  if (error) throw error
  if (status !== 0) throw new Error(`${command} ${args.join(' ')} 执行失败`)
}

function checkWorkingTree(head) {
  if (readGit('branch', '--show-current') !== 'main' || readGit('rev-parse', 'HEAD') !== head) {
    throw new Error('请在 main 分支发布，发布期间不要切换分支或提交。')
  }
  if (readGit('status', '--porcelain')) {
    throw new Error('请先提交待发布的改动，确保工作区干净。')
  }
}

function versionParts(tag) {
  return tagPattern.exec(tag).slice(1).map(BigInt)
}

function compareVersions(left, right) {
  const a = versionParts(left)
  const b = versionParts(right)
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1
  }
  return 0
}

function release() {
  const dryRunValue = process.env.DRY_RUN ?? '0'
  if (!['0', '1'].includes(dryRunValue)) throw new Error('DRY_RUN 只能设为 0 或 1。')
  const dryRun = dryRunValue === '1'
  const version = process.env.VERSION?.trim()
  const requested = version && (version.startsWith('v') ? version : `v${version}`)
  if (requested && !tagPattern.test(requested)) {
    throw new Error('VERSION 必须是 X.Y.Z 或 vX.Y.Z 格式，版本段不能有前导零。')
  }

  const head = readGit('rev-parse', 'HEAD')
  if (readGit('branch', '--show-current') !== 'main') {
    throw new Error('请切换到 main 分支后再发布。')
  }
  if (!dryRun) checkWorkingTree(head)

  const remoteTags = new Map()
  let remoteHead
  for (const line of readGit('ls-remote', 'origin', branchRef, `${tagRef}v*`).split('\n')) {
    const [object, ref] = line.split('\t')
    if (ref === branchRef) {
      remoteHead = object
    } else if (ref?.startsWith(tagRef)) {
      const peeled = ref.endsWith('^{}')
      const tag = ref.slice(tagRef.length).replace(/\^\{\}$/, '')
      if (tagPattern.test(tag) && (peeled || !remoteTags.has(tag))) remoteTags.set(tag, object)
    }
  }
  if (!remoteHead || spawnSync('git', ['merge-base', '--is-ancestor', remoteHead, head]).status !== 0) {
    throw new Error('当前 main 需要先同步 origin/main，避免发布落后或分叉的提交。')
  }

  const localTags = readGit('tag', '--list', 'v*').split('\n').filter(tag => tagPattern.test(tag))
  const tagsAtHead = new Set(readGit('tag', '--points-at', head, '--list', 'v*').split('\n'))
  const versions = [...new Set([...localTags, ...remoteTags.keys()])].sort(compareVersions)
  const latest = versions.at(-1)
  const existing = versions.findLast(tag => tagsAtHead.has(tag) || remoteTags.get(tag) === head)

  if (existing && requested && requested !== existing) {
    throw new Error(`当前提交已关联 ${existing}，请先提交新的改动再创建其他版本。`)
  }

  if (existing && remoteTags.get(existing) === head) {
    console.log(`当前提交已发布为 ${existing}，无需重复推送。`)
    if (dryRun && readGit('status', '--porcelain')) console.log('提交工作区改动后可发布下一版本。')
    return
  }

  const tag = existing || requested || (latest ? nextPatch(latest) : 'v0.0.1')
  if (remoteTags.has(tag) || (!existing && localTags.includes(tag))) {
    throw new Error(`标签 ${tag} 已存在，拒绝覆盖。`)
  }
  if (latest && compareVersions(tag, latest) < 0) {
    throw new Error(`发布版本必须高于已有版本 ${latest}。`)
  }

  console.log(`发布计划：main ${head.slice(0, 7)} → npm ci → npm run build → 推送 ${tag}`)
  if (dryRun) {
    console.log('预演结束。未构建、未创建标签、未推送。')
    if (readGit('status', '--porcelain')) console.log('正式发布前请先提交工作区改动。')
    return
  }

  run('npm', 'ci')
  run('npm', 'run', 'build')
  checkWorkingTree(head)

  if (!existing) run('git', 'tag', '-a', tag, head, '-m', `发布 liujit-landing ${tag.slice(1)}`)
  const ref = `${tagRef}${tag}`
  run('git', 'push', '--atomic', 'origin', `${head}:${branchRef}`, `${ref}:${ref}`)
  console.log(`已推送 ${tag}，GitHub Pages 和 SWR 镜像将分别构建发布。`)
}

function nextPatch(tag) {
  const [major, minor, patch] = versionParts(tag)
  return `v${major}.${minor}.${patch + 1n}`
}

try {
  release()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
