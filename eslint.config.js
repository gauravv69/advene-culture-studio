import js from '@eslint/js'
import ts from 'typescript-eslint'
export default ts.config({ ignores: ['src/components/reactbits/**'] }, js.configs.recommended, ...ts.configs.recommended)
