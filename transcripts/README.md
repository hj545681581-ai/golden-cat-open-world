# Transcripts 说明（提交时由主号用 kit CLI 打包）

本作品由 Muse 会话构建。提交时不要手写或重构会话记录，按 kit 要求打包原始会话：

    node cli/makefun.mjs bundle --repo <repo> --out transcripts.tar.gz

- 在解包的 kit 目录内运行；bundle 会自动收集 Muse 会话日志、指令文件，
  以及 ~/workspace/system/system_prompt.md 作为系统提示。
- 个人信息脱敏用 --redact "<原文>" 逐项传（姓名/邮箱/电话等），不要删改代码与工具输出。
- 打包后跑 kit 的 check，确认 transcripts 检查通过再提交。
- 本目录只放本说明，不放伪造的会话文件。
