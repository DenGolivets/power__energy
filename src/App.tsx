import Layout from './components/layout/Layout';
import HeroSection from './components/sections/HeroSection';
import ProblemsSection from './components/sections/ProblemsSection';
import FeaturesSection from './components/sections/FeaturesSection';
import FormulaSection from './components/sections/FormulaSection';
import BenefitsSection from './components/sections/BenefitsSection';
import ProductsSection from './components/sections/ProductsSection';
import ReviewsSection from './components/sections/ReviewsSection';
import AboutSection from './components/sections/AboutSection';
import FAQSection from './components/sections/FAQSection';
import CTASection from './components/sections/CTASection';
import ManifestoSection from './components/sections/ManifestoSection';

export default function App() {
  return (
    <Layout>
      <div id="home"><HeroSection /></div>
      <div id="problems"><ProblemsSection /></div>
      <div id="features"><FeaturesSection /></div>
      
      <div id="formula"><FormulaSection /></div>
      <div id="benefits"><BenefitsSection /></div>
      <div id="manifesto"><ManifestoSection /></div>
      <div id="products"><ProductsSection /></div>
      
      <div id="reviews"><ReviewsSection /></div>
      <div id="about"><AboutSection /></div>
      <div id="faq"><FAQSection /></div>
      <div id="cta"><CTASection /></div>
    </Layout>
  );
}