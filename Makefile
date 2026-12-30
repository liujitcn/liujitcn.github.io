VERSION ?=
DRY_RUN ?= 0

export VERSION DRY_RUN

.PHONY: help tag

help:
	@printf '%s\n' 'make tag                        构建并发布下一个补丁版本' \
		'make tag VERSION=X.Y.Z          构建并发布指定版本' \
		'make tag DRY_RUN=1               预览版本和推送计划'

tag:
	@node scripts/tag-release.mjs
