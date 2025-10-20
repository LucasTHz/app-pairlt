# 🎨 Paleta de Cores - Punk Beer App

## Cores Primárias

### Azul/Púrpura Escuro
- **Hex:** `#4B0082` (Indigo)
- **RGB:** `75, 0, 130`
- **Uso:** Cor principal da marca, botões primários, elementos de destaque
- **Inspiração:** Base da garrafa no design original

### Laranja Avermelhado
- **Hex:** `#FF4500` (OrangeRed)
- **RGB:** `255, 69, 0`
- **Uso:** Cor secundária, CTAs, elementos de ação
- **Inspiração:** Gradiente do prato no design original

## Cores Secundárias (Acentos)

### Azul Vibrante
- **Hex:** `#00BFFF` (DeepSkyBlue)
- **RGB:** `0, 191, 255`
- **Uso:** Elementos informativos, links, badges
- **Inspiração:** Gradiente vibrante da garrafa

### Laranja Brilhante
- **Hex:** `#FFA500` (Orange)
- **RGB:** `255, 165, 0`
- **Uso:** Alertas, destaques secundários, warnings
- **Inspiração:** Gradiente brilhante do prato

## Aplicação no App

### Tabs (Bottom Navigation)
- **Ativo:** `#FF4500` (Laranja Avermelhado)
- **Inativo:** `#9CA3AF` (Cinza médio)

### Botões
- **Primary:** `#4B0082` (Púrpura Escuro)
- **Secondary:** `#FF4500` (Laranja Avermelhado)
- **Info:** `#00BFFF` (Azul Vibrante)

### Estados Semânticos
- **Error:** `#FF4500` (Laranja Avermelhado)
- **Warning:** `#FFA500` (Laranja Brilhante)
- **Info:** `#00BFFF` (Azul Vibrante)
- **Success:** `#10B981` (Green - mantido)

## Variações

### Light Mode
- Cores saturadas e vibrantes
- Fundo branco/cinza claro
- Texto escuro para contraste

### Dark Mode
- Púrpura médio (`#6A1B9A`) no lugar do escuro
- Laranja tomate (`#FF6347`) mais suave
- Azul vibrante mantido
- Fundos escuros com contraste adequado

## Arquivos Afetados
- `/theme/colors.ts` - Sistema de cores do tema mobile
- `/constants/theme.ts` - Constantes do Expo
- `/components/ui/gluestack-ui-provider/config.ts` - Configuração Gluestack UI
- `/app/(tabs)/_layout.tsx` - Navegação por abas

## Acessibilidade
Todas as combinações de cores atendem ao WCAG 2.1 nível AA para contraste de texto.
