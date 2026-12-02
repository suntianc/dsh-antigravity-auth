# Changelog

## [Unreleased]

## [0.1.14] - 2026-12-02

- Chat and video now report uncached input and cache reads separately, include reasoning in output, and preserve a consistent provider total. [#51](https://github.com/suntianc/dsh-antigravity-auth/issues/51)
- DSH can send more than 64 tools in their original order. The optional `maxTools` setting caps a request and logs truncation. Multiline tool and parameter descriptions retain up to 4,096 characters. [#52](https://github.com/suntianc/dsh-antigravity-auth/issues/52)
- The quota dashboard keeps windows with a balance even when the provider omits the reset time. It shows a local reset date and a live countdown when supplied, displays full undated windows as “100% available”, and labels the Gemini 4 quota card “Gemini 4 models”.

- 聊天和视频分别统计未缓存输入和缓存读取，将推理计入输出，并保留与分项一致的上游 Token 总数。[#51](https://github.com/suntianc/dsh-antigravity-auth/issues/51)
- DSH 默认按原始顺序发送全部工具，支持超过 64 个。可用 `maxTools` 设置上限，发生截断时会记录日志。工具和参数的多行描述最多保留 4,096 个字符。[#52](https://github.com/suntianc/dsh-antigravity-auth/issues/52)
- 上游省略重置时间时，额度面板仍会显示余额。有重置时间的窗口显示本地重置日期、时刻和实时倒计时，满额且没有重置时间的窗口显示「100% 可用」。Gemini 4 额度卡片更名为「Gemini4模型」。

## [0.1.13] - 2026-11-19

- Add Gemini 4 Neon through the public registry in `@cortexkit/antigravity-auth-core@3.1.10`. The picker offers Low, Medium, High (default), and XHigh when the account's live catalog includes Neon. Thanks to @rrkyd for mapping the routes in #50.
- Document proxy setup for OAuth login and Antigravity requests while keeping loopback traffic direct.

- 通过 `@cortexkit/antigravity-auth-core@3.1.10` 的公开模型目录接入 Gemini 4 Neon。账号实时目录包含 Neon 时，选择器提供 Low、Medium、High（默认）及 XHigh。感谢 @rrkyd 在 #50 中整理路由。
- 补充 OAuth 登录和 Antigravity 请求的代理配置，保留本地回环流量直连。

## [0.1.12] - 2026-11-17

- Bump `@cortexkit/antigravity-auth-core` to `3.1.2`, bringing the Gemini 4 Argon, Carbon and Hydrogen routes and the Claude Opus/Sonnet 5.5 routes into the public catalog. Each Gemini 4 family advertises its captured effort tiers and resolves to `gemini-4-<family>-<tier>`; the wire route already names its effort, so no explicit `thinkingConfig` is sent.
- Retire the model ids the 3.x core no longer serves (`gemini-3.5/3.6/3.7-flash`, `gemini-3.1-pro`, the Claude 4.6 routes) from the snapshot, and move the live-gate and video defaults to `antigravity-gemini-3.8-flash`.
- Report the Gemini 4 Argon weekly pool (`gemini-argon-wtu-weekly`) as its own quota group instead of folding it into the shared Gemini pool, matching the Antigravity client's separate "Gemini 4 Argon Weekly Limit". Carbon and Hydrogen have no separate bucket and stay on the shared Gemini pool.
- Fix live model discovery when the family or tier is supplied through `modelName`, and expose Claude Opus/Sonnet 5.5 Low/Medium/High effort selection (default Low) with the selected tier in both the wire route and metadata.
- Preserve the 0.1.11 prompt compatibility implementation and its AgentLoop regression checks while moving the reroute fixture to Gemini 4 Carbon.
- Give Argon, Carbon, and Hydrogen their own effort selectors: Medium defaults for Argon and Carbon, High for Hydrogen, plus Hydrogen's XHigh tier.
- Adopt the 3.1 surface: `resolveModelWithTier` takes only the model, the request-session store drops its namespace argument and completion hook (3.1 rotates the execution id while building request metadata), and the audited CLI identity advances to `antigravity/cli/1.5.8`.


- 升级 core 至 `3.1.2`，新增 Gemini 4 Argon/Carbon/Hydrogen 与 Claude Opus/Sonnet 5.5，移除已退役的 Gemini 3.5/3.6/3.7 Flash、Gemini 3.1 Pro 和 Claude 4.6 路由；已有会话需要重新选择当前模型。
- 新增三款 Gemini 4 模型的推理档位与输出上限，单独展示 Argon 周额度；Carbon/Hydrogen 使用共享 Gemini 额度。
- 修复 Claude 5.5 推理档位选择与 `modelName` 目录发现，保留 0.1.11 提示兼容修复，补齐模型退役、档位、目录及中英文额度界面回归验证。

## [0.1.11] - 2026-11-17

- Repair the exact browser-context sentence in `app:web-surface` prompt contributions, addressing the reproduced Gemini 3.8 Flash HTTP 429 case in #47. Thanks to @krymov for isolating the sentence in PR #48.
- Preserve quoted absolute paths and URLs during host-name and browser-sentence substitutions. Keep the existing transport, identity headers, thinking configuration and dependency graph.
- Cover recovery on the next turn of a previously refused session. The same minimal implementation completed a real DSH 0.2.2-rc.3 desktop session with Gemini 3.8 Flash / Medium after installation.

- 修复 `app:web-surface` 提示贡献中的完全匹配浏览器上下文句，解决 #47 中已复现的 Gemini 3.8 Flash HTTP 429 场景。感谢 @krymov 在 PR #48 中定位该句。
- 在主机名称和浏览器句替换时保留引号内的绝对路径与 URL，沿用现有传输、身份请求头、thinking 配置和依赖图。
- 增加已失败会话下一轮恢复的回归覆盖。同一最小实现安装后，已在真实 DSH 0.2.2-rc.3 desktop 会话中使用 Gemini 3.8 Flash / Medium 完成回复。

## [0.1.10] - 2026-11-15

- Expand #47 prompt compatibility to the built-in rules of `dsh-prompt-compat`: replace the default identity sentence within extended sections, and neutralize the host name in `harness:source` / `app:web-surface` sections and runtime contexts.
- Preserve the transformed context snapshots through request-time refresh, retaining paths, GUI URLs, interpolation flags and operating instructions. Keep default-on coverage for every model on owned Antigravity routes with one opt-out switch.
- Add regressions for repeated identity sentences, context refresh, lifecycle restoration and consecutive AgentLoop turns. This does not establish an upstream-confirmed cause or universal fix for HTTP 429.

- 补齐 #47 提示兼容范围，与 `dsh-prompt-compat` 默认规则一致：身份段内局部替换，并处理源码说明、Web 界面说明及对应运行时上下文。
- 请求前刷新上下文后仍保留替换结果，同时保留路径、GUI 地址和操作说明；全部 Antigravity 模型默认开启，只需一个开关即可关闭。
- 新增重复身份句、上下文刷新、卸载恢复与连续两轮对话回归验证；不将本次修改宣称为所有上游 429 的已确认修复。

## [0.1.9] - 2026-11-15

Combined record for the single #47 compatibility fix shipped across 0.1.8–0.1.9. Version 0.1.8 was published with an unintended disabled default and is superseded by 0.1.9; it is not a separate feature release. Existing npm versions, tags, and artifacts are retained unchanged.

0.1.8–0.1.9 合并为同一项 #47 兼容修复记录。0.1.8 因错误的默认关闭设置，已由 0.1.9 替代，不作为两项独立功能；已发布的 npm 版本、tag 和制品保持不变。

- Enable `promptCompatibility` by default for all models on provider routes owned by this Antigravity adapter, including upgrades with no existing setting. Explicit `false` still disables it; model-name/version changes do not require changes to this compatibility rule.
- At public SystemPrompt assembly, replace only the exact default `harness:identity` sentence with a generic coding-assistant sentence. Keep truthful HTTP attribution, authentication, endpoints, other instructions, contexts, tools, user content, complete personas, and lifecycle disposal unchanged.
- Scope compatibility to owned `google-antigravity`/`google` routes. Later cross-provider `agent/request` rerouting is unsupported, and direct calls bypassing assembly are unchanged. Cover Gemini, Claude, GPT-OSS, future model names, upgrade defaults, and opt-out behavior offline; live comparisons covered only Gemini 3.8 Flash and do not establish a universal 429 fix.

## [0.1.7] - 2026-11-14

- Fix #47 diagnostics: report HTTP 429 without assuming the displayed weekly quota is exhausted; preserve only bounded, allowlisted provider hints and validated retry delays, without automatic retries.
- Bind quota snapshots to the active account and invalidate them on credential changes; prevent stale requests and delayed credential lookups from overwriting a newer account's quota.
- Show the quota query timestamp and snapshot limitation in English and Chinese, clear obsolete quota after refresh failures or account changes, and recover refresh controls after logout during a pending query.
- Keep the DSH `0.2.1-rc.5` baseline and existing upstream protocol unchanged. Offline checks do not establish the cause or resolution of the reporter's upstream 429.

## [0.1.6] - 2026-11-11

- Fix #44: default grounded search to `antigravity-gemini-3.8-flash` while preserving explicit model overrides and Host provider selection.
- Classify embedded provider errors and safety blocks without leaking response details, and reject late SSE failures instead of returning earlier partial results.
- Preserve normal Markdown whitespace in search answers, collect candidate text once, and retain strict source URL/title/snippet validation.
- Refocus the bilingual READMEs on setup, capabilities, troubleshooting, and safety boundaries.

## [0.1.5] - 2026-11-06

- Accept the Host-generated OAuth `select_account consent` prompt so login can open the Google authorization page and show its manual link, addressing a released-package defect consistent with #43.
- Display status and account-action failures, keep login failures visible across status refreshes, and clear transient polling errors after recovery.
- Add a Host-to-settings regression for blocked or throwing browser openers, cancellation, fresh login retries and listener cleanup. Keep the DSH `0.2.1-rc.5` development baseline unchanged.

## [0.1.4] - 2026-10-30

- Verify the plugin against the coherent DSH `0.2.1-rc.5` graph and forward the admitted request peer for account RPC.
- Respect DSH WebRuntime provider selection without mutating its private selection state.
- Remove the DSH version range restriction from published peers and retire the unused `dsh-invariants` peer.

## [0.1.4-rc.6] - 2026-10-13

- Adapt the plugin to DSH `0.2.0-rc.2` and keep the tested dependency graph coherent.
- Preserve the existing credential isolation, V4 tool history, signed replay, and concurrent search cancellation behavior.
- Update the matching official source verification target and remove obsolete prerelease age exceptions.
- Fix Windows test isolation so test fixtures do not overwrite live user credentials or capability gates in `%LOCALAPPDATA%\dsh-antigravity-auth`.
- Register `google` as an alias provider route alongside `google-antigravity` so sessions and configurations specifying `google` seamlessly route to `AntigravityAdapter`.
- Robustify project ID normalization to handle resource name prefixes and alphanumeric IDs.
- Keep Host test fixtures isolated from live profile data and preserve explicit Web Search provider selections.

## [0.1.4-rc.5] - 2026-09-28

- Align the plugin and its dependency graph with DSH `0.2.0-rc.1`, Cordis `4.0.4`, and Schemastery `3.18.4`.
- Migrate capability controls to Config Forms and volatile settings, forward the Connection RPC operator, and map V4 role `tool` messages to provider history.
- Verify with the full package gate and artifacts built from the official DSH source tag; real account and private transport flows remain unverified.

## [0.1.4-rc.4] - 2026-09-25

- Fix #35: cancelling pending concurrent web searches no longer emits an unhandled TLS socket error that terminates the DSH Host. Cancellation errors still return to callers and affected sockets close.

## [0.1.4-rc.3] - 2026-09-20

- Fix #33: allow Gemini to reuse a completed tool-call ID for a later tool while preserving each result's original function name. Reject IDs reused before their result and orphan/duplicate results; retain Claude and GPT-OSS history validation.

## [0.1.4-rc.2] - 2026-09-20

- Preserve Gemini thinking/tool signatures and replay block alignment across empty trailing frames, repair truncated historical tool arguments, and limit capacity retries to HTTP 503; HTTP 429 and other statuses are not retried.
- Fix account-switch races during refresh, logout, and revoke: each operation retains its credential snapshot, stale cache updates and removals are rejected, and cleanup preserves the new account's capability evidence.
- Private LLM transport failures now surface a safe failure kind and HTTP status (for example `protocol drift (HTTP 400)`) instead of the opaque "failed safely" card. Gemini thinking-signature replay remains as landed in #29.
- Caches multiple Antigravity Google accounts locally and activates one at a time through `/antigravity-auth` (`/anti`) `accounts`, `switch`, `login`, `logout`, and `remove`. Refresh-token rotation, logout/revoke cleanup, and userinfo email backfill bind to the account that started the operation, so a late result cannot overwrite or delete a different active account.

## [0.1.4-rc.1] - 2026-09-10

- Completes English settings descriptions, localizes the ready status and capability control labels, and uses natural English/Chinese quota reset word order. Adds dictionary and language-switching regression coverage.

- Shows quota reset countdowns of at least 24 hours in localized days, hours, and minutes (`3d 22h 43m` / `3天 22h 43m`), preserving shorter and expired countdowns. Fixes #24.

- Updates development dependencies, peer ranges, package checks, and the matching source verification target to DSH `0.1.5-rc.1`. Existing authentication, model, search, and media contracts remain covered by offline tests.
- Moves the development baseline to DSH `0.1.5-rc.1`. Gemini and Claude requests preserve V3 system-message text in `systemInstruction`; one-shot `options.system` remains a preface, followed by system messages in order. Account operations use authenticated `/api/antigravity-auth/*` routes with the existing static loopback guard. Terminal commands keep their existing names.

- Added an `antigravity-auth` slash command (`status` default, `login`, `cancel`, `logout`) on surfaces that host the DSH `commands` seam. Account operations are the terminal login entry point: they run on a local DSH Host (no WebServer, or an explicitly `127.0.0.1`-bound one) and are denied before touching the auth service whenever the WebServer exposes the shared commands seam on another interface. `login` opens the Google sign-in page in the default browser (best-effort platform opener) and never echoes the authorization URL (state handle and PKCE challenge) into persisted command results or the session log. The Windows opener passes the URL quoted and verbatim to `cmd /c start`, so every `&`-separated OAuth parameter reaches the browser, and a failed browser launch is reported without reproducing the URL. A pending authorization no longer blocks `login`: the command cancels the previous flow and starts a fresh PKCE exchange, matching the Web settings card, so an abandoned browser handoff can be retried immediately instead of waiting out the five-minute TTL.
- Fixed capability registration after a successful browser login. The OAuth loopback callback commits the credential without passing through the public `completeCallback` wrapper, so the committed state was never published to status listeners and the LLM provider plus Search/Image/Video routes stayed unregistered until the Host restarted. The commit point now notifies status listeners, so the running Host registers those routes immediately.

## [0.1.4-alpha.6] - 2026-09-07

- Add explicit DSH `0.1.3-alpha.1` source compatibility alongside the npm alpha.5 baseline; keep dependency graphs separate.
- Add reproducible isolated source-package checks and coherent lockfile validation.

## [0.1.4-alpha.5] - 2026-09-03

- Raised the development and peer baseline to DSH `0.1.2-alpha.5`, Cordis `4.0.2`, and Schemastery `3.18.2`, with one coherent prerelease dependency graph.
- Migrated tool-call IDs, Settings registration, Session event reads, Connection result types, browser Context owners, and client injection metadata to alpha.5 public APIs; removed the retired client-runtime and Host apiproxy packages.
- Preserved fail-closed account controls after alpha.5 removed per-method RPC authority: only an explicit `127.0.0.1` Web bind uses the real dispatcher; absent, all-interface, and unknown binds receive an inert value-free denial, while non-loopback clients hide the settings section.
- Updated the audited community core snapshot to `2.2.0`, normalizing the live `gemini-3.8-flash-tiered` directory alias so Gemini 3.8 Flash survives live intersection with its native Medium default and captured Low/Medium/High wire routes and request metadata.
- Realigned private requests with the audited AGY 1.1.24 wire identity and envelope: the fixed CLI User-Agent replaces obsolete desktop/X-Goog metadata headers while preserving the mandatory DSH secondary attribution, and Gemini 3.8 sends captured numeric thinking budgets plus the `userAgent` field.
- Drained successful SSE bodies after provider terminal events and replaced Node's race-prone `Readable.toWeb()` bridge with its async-iterable Web Stream bridge, preventing legitimate response cancellation from crashing the Host with `ERR_INVALID_STATE`.
- Refreshed the release README with current Gemini 3.8 behavior, exact prerelease/tag/tarball installs, the real Host row ID, and no obsolete rc.2 migration warnings.

## [0.1.3] - 2026-08-31

- Restored reliable Claude Opus tool selection by preserving the complete DSH system prompt and applying the audited Claude tool instruction, strict parameter descriptions, and validated function-calling mode.
- Fixed Claude continuation after parallel tool execution by preserving call/response IDs, applying the safe thought-signature sentinel, dropping unsigned reasoning replay, and grouping correlated function responses.
- Mapped exact bounded Antigravity context-window overflow responses into DSH compaction recovery while retaining fail-closed parsing, timeout, response-size, frame-size, depth, and redaction limits.

## [0.1.2] - 2026-08-27

- Kept the Antigravity provider visible in DSH's stock model catalog during explicitly allowlisted transient live-discovery failures by falling back to the audited pinned text snapshot.
- Preserved fail-closed handling for missing authentication, authorization denial, cancellation, attribution rejection, unknown failures, and successful live catalogs with no supported-model intersection.

## [0.1.1] - 2026-08-25

- Fixed Windows reads of auth, capability-gate, and controlled live-image records by applying `0700`/`0600` mode rejection only on POSIX while retaining symlink, file-type, size, schema, and content validation on every platform.
- Raised the minimum and tested DSH package baseline to `0.1.1-rc.2` and regenerated one coherent rc.2 dependency graph.
- Confirmed that rc.2's additive LLM preparation and normalized request-image pipeline preserve the plugin's public seams; Antigravity keeps its private transport and existing `AttachmentStore.readImage()` path rather than adopting DeepSeek Files API behavior.

## [0.1.0] - 2026-08-22

- Removed callback-URL submission from browser RPC, added closed value-free RPC error validation, and made every settings action abort with component lifetime.
- Replaced private-endpoint `fetch` dispatch with a plugin-owned TLS/raw HTTP/1.1 serializer that fixes ordered audited `agy` framing and mandatory truthful DSH secondary attribution.
- Added credential-lineage-fenced, value-free Gate 0/L/S/I/V and independent atomically persisted Gemini/Claude/GPT-OSS outcomes; Auth/LLM is derived directly from all three rather than a separately writable aggregate pass.
- Added an explicitly acknowledged, one-gate-at-a-time packed `live:gates` harness that remains outside default checks, does not construct credential/network services before opt-in, and persists Gate I outputs through an owner-only content-addressed AttachmentStore seam after bounded PNG chunk/CRC/zlib/pixel admission.
- Exposed pinned snapshot, live-available, unavailable, refresh-failed, and protocol-drift model states while keeping exact pinned-model requests independent from advisory catalog absence; fixed call-id-correlated tool-result names and fragmented function-call assembly.
- Changed multi-image generation to independent no-retry requests with partial-success warnings, validates declared MIME against admitted bytes, and rechecks workspace target identity/version around bounded image/video reads.
- Made each Gate 0/L or selected family run one catalog-free request, distinguished generic forbidden failures from attribution rejection, made Gate V require an exact deterministic pixel-only fixture answer, and fenced replacement logins from prior-account gate evidence.
- Added the public Antigravity `LlmAdapter` with pinned/live-intersected model discovery, bounded SSE/JSON translation, pre-delta auth replay, and bounded provider replay metadata.
- Added grounded Web Search, AttachmentStore-backed image generation/edit/list tools, workspace media admission, quota/usage normalization, and the gated MP4 video understanding POC.
- Added Host settings namespaces, client SettingsScope toggles, quota-safe usage UI, and shared single-account service lifecycle wiring.
- Added offline transport, replay, quota, media, search, and adapter fixtures; package exports now include the bounded Host capability modules.
- Added fixed, read-only `loadCodeAssist` project discovery through the centralized Wire Identity policy; only normalized project metadata can gate and replace a single-account credential.
- Added distinct safe project discovery states for unavailable, authentication, forbidden, rate-limited, offline, malformed, and protocol-drift outcomes; no onboarding or fallback project is attempted.
- Raised the minimum and tested DSH package baseline to `0.1.1-rc.1`, regenerated a coherent rc.1 lockfile, and added peer-graph verification before the full offline check.
- Confirmed that the rc.1 credentials/authorization, session-projection, client boot, and sandbox changes require no current Antigravity behavior migration; plugin-owned auth and Wire Identity modules remain unchanged.
- Added the offline-verifiable Host-only single-account PKCE S256 login path with a strict loopback callback listener.
- Added one-shot state expiry/cancellation, fixed-port conflict handling, remote callback URL submission, and safe value-free login status RPC results.
- Added injected project validation and versioned owner-only atomic persistence; access tokens remain Host memory and failed validation preserves the existing account.
- Added pending, success, cancelled, expired, port-conflict, and safe failure settings states in English and Chinese.
- Added independently addressable, gate-visible Auth/LLM, Search, Image, and Video rows.
- Retained the plugin-owned Wire Identity seam and its fixed provider-attribution policy.
