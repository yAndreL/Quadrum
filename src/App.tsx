import { Cabecalho } from './components/Cabecalho';
import { CorpoPaginaCenario } from './components/CorpoPaginaCenario';
import { HeroLanding } from './components/HeroLanding';
import { Rodape } from './components/Rodape';
import { SecaoAutomatize } from './components/SecaoAutomatize';
import { SecaoDepoimentos } from './components/SecaoDepoimentos';
import { SecaoEscuroStack } from './components/SecaoEscuroStack';
import { SecaoFaq } from './components/SecaoFaq';
import { SecaoLoveWall } from './components/SecaoLoveWall';
import { SecaoMarqueeLogos } from './components/SecaoMarqueeLogos';
import { SecaoPorQue } from './components/SecaoPorQue';
import { SecaoProdutoTabs } from './components/SecaoProdutoTabs';
import { SecaoWorkflows } from './components/SecaoWorkflows';
import { useAnimacaoRolagem } from './hooks/useAnimacaoRolagem';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export default function App() {
  const movimentoReduzido = usePrefersReducedMotion();
  useAnimacaoRolagem({ ativo: !movimentoReduzido });

  return (
    <div className="min-h-screen bg-[var(--oh-cream)] text-[var(--oh-ink)] antialiased">
      <Cabecalho />
      <main>
        <HeroLanding animacaoAtiva={!movimentoReduzido} />
        <CorpoPaginaCenario>
          <SecaoWorkflows />
          <SecaoMarqueeLogos />
          <SecaoProdutoTabs />
          <SecaoPorQue />
          <SecaoAutomatize />
          <SecaoDepoimentos />
          <SecaoEscuroStack />
          <SecaoLoveWall />
          <SecaoFaq />
          <Rodape />
        </CorpoPaginaCenario>
      </main>
    </div>
  );
}
