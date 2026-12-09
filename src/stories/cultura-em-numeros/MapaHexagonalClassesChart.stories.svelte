<script lang="ts" module>
  import type { ComponentProps } from 'svelte';
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import MapaHexagonalClassesChart from '$lib/components/eixo6/MapaHexagonalClassesChart.svelte';
  import { MAPA_CLASSES_STEPS } from '$lib/components/eixo6/steps';
  import Etapas from './_Etapas.svelte';
  import { FONTE, UFS, valoresPorUf } from './_exemplos';

  /**
   * O Brasil esquemático em hexágonos, um por UF, cada um na cor da classe do
   * seu valor, com a sigla e o valor dentro.
   *
   * **Função:** território — um valor por UF, em classes.
   *
   * **Quando usar:** como o *Mapa por UF*, quando todos os estados precisam do
   * mesmo espaço: os pequenos do Nordeste levam o valor como os grandes, e as
   * regiões podem se afastar (`regionGap`).
   *
   * **Quando não usar:** quando a forma real do território importa, *Mapa por
   * UF*; para dois valores por UF, *Mapa hexagonal*; para uma situação em vez
   * de um valor, *Mapa hexagonal categórico*.
   *
   * **Dados:** `values: MapaUfValor[]` — `uf` (sigla) e `value`, como no *Mapa
   * por UF*. `breaks` traz os limites inferiores das classes acima da primeira,
   * em ordem crescente; `classLabels` troca as faixas da legenda por nomes;
   * `legendCounts` escreve quantas UFs caem em cada classe.
   *
   * **Etapas (`MAPA_CLASSES_STEPS`):** território → classes, as mesmas do *Mapa
   * por UF*: o host troca um pelo outro sem mexer na narrativa. `highlight`
   * recebe a sigla de uma UF, uma região (`Nordeste` ou `NE`) ou o nome de uma
   * classe.
   *
   * ```ts
   * import { MapaHexagonalClassesChart, MAPA_CLASSES_STEPS } from 'sniic-design-system';
   * ```
   */
  const { Story } = defineMeta({
    title: 'Cultura em Números/Gráficos/Mapa hexagonal por classes',
    globals: { backgrounds: { value: 'cultnum-bg' } },
    component: MapaHexagonalClassesChart,
    tags: ['autodocs'],
    parameters: { controls: { disable: true } },
  });

  type Args = ComponentProps<typeof MapaHexagonalClassesChart>;

  const pct = (v: number) => `${Math.round(v)}%`;
  const decimal = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const valores = valoresPorUf(7, 4, 62).map(({ uf, valor }) => ({ uf, value: valor }));
  const etapas = MAPA_CLASSES_STEPS;
  const opcoes = [...UFS, 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'];

  /** Mestras e mestres premiados a cada 100 mil habitantes (Cultura em Números 2026, Eixo 3). */
  const mestres = [
    { uf: 'RR', value: 1.26 },
    { uf: 'AP', value: 1.23 },
    { uf: 'AL', value: 1.18 },
    { uf: 'SE', value: 1 },
    { uf: 'DF', value: 0.99 },
    { uf: 'PA', value: 0.99 },
    { uf: 'AC', value: 0.96 },
    { uf: 'MA', value: 0.86 },
    { uf: 'RN', value: 0.67 },
    { uf: 'TO', value: 0.66 },
    { uf: 'PB', value: 0.58 },
    { uf: 'PE', value: 0.53 },
    { uf: 'CE', value: 0.42 },
    { uf: 'MS', value: 0.4 },
    { uf: 'ES', value: 0.39 },
    { uf: 'SC', value: 0.38 },
    { uf: 'BA', value: 0.35 },
    { uf: 'MG', value: 0.34 },
    { uf: 'GO', value: 0.34 },
    { uf: 'RS', value: 0.33 },
    { uf: 'MT', value: 0.33 },
    { uf: 'RO', value: 0.32 },
    { uf: 'PR', value: 0.31 },
    { uf: 'PI', value: 0.31 },
    { uf: 'RJ', value: 0.29 },
    { uf: 'AM', value: 0.2 },
    { uf: 'SP', value: 0.19 }
  ];
</script>

<script lang="ts">
  let step = $state(etapas.length - 1);
  let highlight = $state<string | null>(null);
</script>

<!-- O gráfico completo (`step = -1`). Os controles mexem nas props desta story. -->
<Story
  name="Padrão"
  args={{
    values: valores,
    breaks: [10, 20, 30, 50],
    formatValue: pct,
    title: 'Uma classe por estado, da mais clara à mais escura',
    subtitle: 'Valor de cada UF, em cinco classes (%)',
    source: FONTE,
  }}
  parameters={{ controls: { disable: false } }}
>
  {#snippet template(args)}
    <div style="max-width: 560px;">
      <MapaHexagonalClassesChart {...args as Args} />
    </div>
  {/snippet}
</Story>

<!-- Um caso real: classes nomeadas, contagem na legenda e as regiões afastadas. -->
<Story name="Classes nomeadas e regiões afastadas">
  {#snippet template()}
    <div style="max-width: 560px;">
      <MapaHexagonalClassesChart
        values={mestres}
        breaks={[0.3, 0.5, 1]}
        classLabels={['Até 0,3', 'De 0,3 a 0,5', 'De 0,5 a 1', 'Mais de 1']}
        formatValue={decimal}
        legendCounts
        regionGap={0.15}
        pillarId={3}
        title="Roraima, Amapá e Alagoas lideram em relação à população"
        subtitle="Mestras e mestres premiados a cada 100 mil habitantes, 2007–2023"
        source="Fonte: MinC/SCDC, Rede de Mestres (2026); IBGE, Censo Demográfico 2022."
      />
    </div>
  {/snippet}
</Story>

<!-- Numa coluna de celular, os hexágonos encolhem: abaixo de um raio mínimo o valor sai, e fica a sigla. -->
<Story name="Coluna estreita">
  {#snippet template()}
    <div style="max-width: 360px;">
      <MapaHexagonalClassesChart values={valores} breaks={[10, 20, 30, 50]} formatValue={pct} title="Mapa hexagonal por classes" />
    </div>
  {/snippet}
</Story>

<!-- O slider percorre `MAPA_CLASSES_STEPS`; o seletor passa o valor de `highlight` (UF, região ou classe), que esmaece o resto. -->
<Story name="Etapas e destaque">
  {#snippet template()}
    <div style="max-width: 560px; display: grid; gap: 1rem;">
      <Etapas {etapas} bind:step {opcoes} bind:highlight />
      <MapaHexagonalClassesChart
        values={valores}
        breaks={[10, 20, 30, 50]}
        formatValue={pct}
        {step}
        {highlight}
        title="Uma classe por estado"
      />
    </div>
  {/snippet}
</Story>
