# Changelog

All notable changes to this project will be documented in this file.

## [0.9.1] - 2026-12-24

### Bug Fixes
- **navbar**: Make the burger reachable from the keyboard (#43) ([`5f40549`](https://github.com/lanesawyer/astro-bulma/commit/5f40549bbca1483a810c0964e1c62d8b886158e2))
- **checkbox,radio**: Keep the space between the box and its label (#44) ([`29905d2`](https://github.com/lanesawyer/astro-bulma/commit/29905d2404a9ba58c9ccad417882ef91b364c753))


## [0.9.0] - 2026-12-24

### Features
- **button**: Add loading, rounded and the medium size (#38) ([`b8112ad`](https://github.com/lanesawyer/astro-bulma/commit/b8112ad92231d8df5d9dcabb615b2eb0ab71fd5c))
- **control**: Add Control, and a label slot on Field (#39) ([`5e0f04e`](https://github.com/lanesawyer/astro-bulma/commit/5e0f04eec5a3950ef916c4a2e91472cb81d784b9))
- **navbar**: Add NavbarDropdown (#40) ([`d611cd9`](https://github.com/lanesawyer/astro-bulma/commit/d611cd9bd4580932ba5b74d7274a07e23349348b))
- **copybutton**: Add CopyButton (#41) ([`777ef36`](https://github.com/lanesawyer/astro-bulma/commit/777ef360825a6a6192d7bc8c039db59fb0dcdc3b))


## [0.8.0] - 2026-12-23

### Features
- Add Buttons, Tags and IconText (#37) ([`d8b727c`](https://github.com/lanesawyer/astro-bulma/commit/d8b727cc75a3592e7f5e2a900dbab22818249aca))


## [0.7.0] - 2026-12-23

### Bug Fixes
- **notification**: Dismiss without an inline handler (#33) ([`81d3079`](https://github.com/lanesawyer/astro-bulma/commit/81d3079c5afbd00ffb0badbd4e00eb9cd5b13760))
- **checkbox**: Don't use the name as the default id (#34) ([`61f4409`](https://github.com/lanesawyer/astro-bulma/commit/61f440913761bc36af5778a354ce4f95e118f4d4))


### Features
- **modal**: Make it a keyboard-friendly dialog (#35) ([`48042e2`](https://github.com/lanesawyer/astro-bulma/commit/48042e29f644b7a928b05a48f048ec8e57889c5e))
- **tabs**: Support the keyboard and screen readers (#36) ([`63cc1d1`](https://github.com/lanesawyer/astro-bulma/commit/63cc1d14de00155101e72f41685af00865f25eea))


## [0.6.0] - 2026-10-17

### Features
- Add AppLayout with an icon-rail sidebar, and composable Menu pieces (#32) ([`20feb22`](https://github.com/lanesawyer/astro-bulma/commit/20feb22805395060c9da628f31839c62ea655381))


## [0.5.1] - 2026-10-03

### Bug Fixes
- **ci**: Publish with npm trusted publishing and resume unpublished releases (#30) ([`9df72cc`](https://github.com/lanesawyer/astro-bulma/commit/9df72cc6063a728df964fd000921b658b24e32df))
- **image**: Render string sources as a plain img (#31) ([`f084e21`](https://github.com/lanesawyer/astro-bulma/commit/f084e215ffee4ce42f4d63e09e18a1f22976fe42))


## [0.5.0] - 2026-10-01

### Bug Fixes
- **tabs,fileinput**: Bind scripts without ClientRouter (#23) ([`30c10ed`](https://github.com/lanesawyer/astro-bulma/commit/30c10ed7a5ae394e7c105c02ae702e485bf4ee55))
- **progress**: Label fallback text as a percent of max (#24) ([`a482db8`](https://github.com/lanesawyer/astro-bulma/commit/a482db8869f435032a36479590c6a6e2040a1d2c))


### CI/CD
- Switch to pnpm/setup@v3 and bump actions (#29) ([`60192b6`](https://github.com/lanesawyer/astro-bulma/commit/60192b6470fae83ba3b44166ae97b9074e781cdd))


### Features
- **notification,select**: Pass through extra HTML attributes (#25) ([`f72e73b`](https://github.com/lanesawyer/astro-bulma/commit/f72e73bce9a3e97085c49ae897645bfd538e075a))
- **sitelayout**: Add full-document SiteLayout (#26) ([`e53f6d7`](https://github.com/lanesawyer/astro-bulma/commit/e53f6d71d47cf5909c14fa8e913bd4c093ed5d79))
- **tag**: Add as prop to render a link or button (#27) ([`c953e9c`](https://github.com/lanesawyer/astro-bulma/commit/c953e9c4526f9b163028bc9afd91325116b6a8f5))


### Miscellaneous
- **deps**: Upgrade astro to 7.3, node 26, pnpm 12 and dev tooling (#28) ([`4648bba`](https://github.com/lanesawyer/astro-bulma/commit/4648bbac2897a6dd1b03f40ffe8f67d3d6c7af68))


## [0.4.0] - 2026-07-10

### Features
- **themetoggle**: Add light/dark mode toggle component (#22) ([`d1e837e`](https://github.com/lanesawyer/astro-bulma/commit/d1e837e1dcdfdf1e58bb249523f6c99ac4018a82))


## [0.3.0] - 2026-07-03

### Features
- Add remaining Bulma 1.0 elements, forms, components, and layouts (#21) ([`f63c4a2`](https://github.com/lanesawyer/astro-bulma/commit/f63c4a22580d2edcd23c25781fe3be957a1a74fb))


## [0.2.6] - 2026-06-24

### Bug Fixes
- **integration**: Use head-inline for all render modes, drop astro:build:done (#20) ([`2fea561`](https://github.com/lanesawyer/astro-bulma/commit/2fea5611ec9d2f7ea66003b2d1aaa796021d0087))


## [0.2.5] - 2026-06-24

### Bug Fixes
- **integration**: Log warnings when build-time theme injection finds no HTML files (#19) ([`e40ba9c`](https://github.com/lanesawyer/astro-bulma/commit/e40ba9c72de2d4fd74d1c4137ad6f8dc25204ca3))


## [0.2.4] - 2026-06-24

### Bug Fixes
- **integration**: Use assets map for build-time HTML injection (#18) ([`6282ba4`](https://github.com/lanesawyer/astro-bulma/commit/6282ba43ad782ce6df3ea7857bae48a82fbecdec))


## [0.2.3] - 2026-06-24

### Bug Fixes
- **integration**: Strip leading slash from pathname before building dist file URL (#17) ([`e9b5c4b`](https://github.com/lanesawyer/astro-bulma/commit/e9b5c4bd4c67e8723b8144e32f4044faf9843913))


## [0.2.2] - 2026-06-24

### Bug Fixes
- **integration**: Use per-mode injection strategy for theme variables (#16) ([`026ce16`](https://github.com/lanesawyer/astro-bulma/commit/026ce16eb1810f1f7879ac5aaade2d11b88661e8))


## [0.2.1] - 2026-06-24

### Bug Fixes
- **integration**: Export astrobulma from a separate subpath to avoid .astro parse errors (#15) ([`f09a3f1`](https://github.com/lanesawyer/astro-bulma/commit/f09a3f1cfe8f9b27b944ade5a56cbcd0175bcd26))


## [0.2.0] - 2026-06-24

### Features
- **integration**: Add astrobulma() integration for Bulma CSS variable theming (#14) ([`34f4d86`](https://github.com/lanesawyer/astro-bulma/commit/34f4d8691efbb73ed0700df3d45663b02aa31097))


## [0.1.0] - 2026-06-16

### Bug Fixes
- Tag name in publish action (#12) ([`99ee3ca`](https://github.com/lanesawyer/astro-bulma/commit/99ee3caf41407a58f5e35a4c5e6e69d9fb176c2b))
- Revert token change (#13) ([`e797a11`](https://github.com/lanesawyer/astro-bulma/commit/e797a1176591d0a7c995c3ba8b5edde7b947a085))


### Features
- **navbar**: Add responsive navbar with burger toggle (#10) ([`b40a877`](https://github.com/lanesawyer/astro-bulma/commit/b40a87766d66c2a6eda60bedf3d17bcec91b3831))
- **progress**: Add Progress bar element (#11) ([`964240d`](https://github.com/lanesawyer/astro-bulma/commit/964240d2b47b09b5aa11637465000ea42c12c9ef))


### Miscellaneous
- Update changelog for untypical release (#8) ([`e8cba0c`](https://github.com/lanesawyer/astro-bulma/commit/e8cba0c1ffb4e9e0a8b4289b1cee9a8ccdfb137c))
- Generic agent setup, make a skill for new/updated components (#9) ([`073159a`](https://github.com/lanesawyer/astro-bulma/commit/073159a87712c6bad07a99920120f6c2c78377b8))


## [0.0.1] - 2026-05-03

### Bug Fixes
- Warnings on GitHub Actions ([`b938234`](https://github.com/lanesawyer/astro-bulma/commit/b9382349d1e73a13de334759430f713037f205d3))


### Features
- Docs site with Starlight ([`d499a5e`](https://github.com/lanesawyer/astro-bulma/commit/d499a5e2df220308c83a6a39ede720fabadd8bcf))
- Layouts (#1) ([`566e3c5`](https://github.com/lanesawyer/astro-bulma/commit/566e3c5bb3b6d934c7ad85750c283d30fe267b6d))


### Miscellaneous
- Fix github docs for layouts (#2) ([`f3c83da`](https://github.com/lanesawyer/astro-bulma/commit/f3c83da90bbeba78ccff4f32610f596f88c3e3a9))
- Upgrade dependencies (#3) ([`378c940`](https://github.com/lanesawyer/astro-bulma/commit/378c940af2af2cd7355c0dd8e87df0e7282d940d))
- Fix build (#4) ([`39ac18b`](https://github.com/lanesawyer/astro-bulma/commit/39ac18b970f64ad3bcfc596f2522087e5e837474))
- GitHub Actions (#5) ([`7c492ae`](https://github.com/lanesawyer/astro-bulma/commit/7c492aeaefe1c5adbd225ccdc764319b45138e14))
- Changelog generation and beginnings of npm publishing (#6) ([`1ef5522`](https://github.com/lanesawyer/astro-bulma/commit/1ef552220b1f297a14a5f019fc63a6adc0e3a2db))
- Allow test to pass on publish if no tests exists for now ([`c98ca82`](https://github.com/lanesawyer/astro-bulma/commit/c98ca824e46571b734085e8a0541b307951068e8))
- Remove unnecessary NPM auth token ([`34103f7`](https://github.com/lanesawyer/astro-bulma/commit/34103f77eb50cfe676cd8f0415cdbeff972a5892))
- Add flag to pass with no tests on publish for now ([`b54a78a`](https://github.com/lanesawyer/astro-bulma/commit/b54a78aaf49e6839bdac6262b1e2a4a3e46c2286))
- Fix publish command (#7) ([`22b2b91`](https://github.com/lanesawyer/astro-bulma/commit/22b2b91ab316f5319a41a6b5731fe5ec2b4e2536))



