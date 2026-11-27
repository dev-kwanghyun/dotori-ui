# 🌰 Dotori UI

도토리처럼 작고 단단한 **픽셀아트 React 디자인 시스템**입니다.
[픽셀 RPG 포트폴리오](https://dev-kwanghyun.github.io/portfolio/)의 UI를 컴포넌트로 정리하면서 시작했습니다.

- 📖 Storybook: https://dev-kwanghyun.github.io/dotori-ui/

## 특징

- **4px 픽셀 그리드**: 간격, 테두리, 그림자가 모두 4px 단위입니다. 모서리는 `box-shadow`로 한 칸씩 깎아 이미지 없이 픽셀 느낌을 냅니다.
- **디자인 토큰**: 색, 간격, 글꼴, 모션을 `--dt-*` CSS 변수로 제공합니다. 원시 팔레트(`--dt-acorn-500`)와 의미 토큰(`--dt-color-primary`)을 나눴습니다.
- **다크 모드**: OS 설정을 따르고, `<html data-theme="dark">`로 강제할 수 있습니다.
- **접근성**: 네이티브 요소를 기본으로 쓰고, 포커스 링, `aria-busy`, `prefers-reduced-motion`을 지원합니다. Storybook a11y 애드온 위반은 에러로 취급합니다.
- **가벼운 번들**: 런타임 의존성이 없고 React만 peer dependency입니다.

## 설치

```bash
npm install dotori-ui
```

```tsx
import { Button, PanelWrap } from 'dotori-ui'
import 'dotori-ui/style.css'

export function Quest() {
  return (
    <PanelWrap titleProps={{ children: '퀘스트 의뢰' }}>
      <p>도토리 10개를 모아 주세요.</p>
      <Button onClick={() => alert('수락!')}>수락</Button>
    </PanelWrap>
  )
}
```

글꼴은 [Galmuri](https://github.com/quiple/galmuri)를 권장합니다. 번들에 포함하지 않으니 사용하는 쪽에서 불러오세요.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css" />
```

## 컴포넌트

| 컴포넌트 | 상태 |
| --- | --- |
| Button | ✅ |
| PanelTitle, PanelWrap | ✅ |
| Input, InputWrap | ✅ |
| Textarea | 예정 |
| Checkbox / Radio / Switch | 예정 |
| Modal (Dialog) | 예정 |
| Toast | 예정 |
| Tabs | 예정 |
| Tooltip | 예정 |
| ProgressBar (HP 바) | 예정 |
| Avatar (픽셀 스프라이트) | 예정 |

## 개발

```bash
npm install
npm run dev              # Storybook (localhost:6006)
npm test                 # Vitest + Testing Library
npm run typecheck
npm run build            # dist/ 라이브러리 빌드
npm run build-storybook  # storybook-static/
```

기술 스택: Vite 라이브러리 모드, React 19, TypeScript, Storybook 10, Vitest

## License

MIT © 김광현
