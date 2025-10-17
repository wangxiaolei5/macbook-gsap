import React from 'react'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import ShowCase from './components/ShowCase'
import Performance from './components/Performance'
import Highlights from './components/Highlights'
import Features from './components/Features'
import Footer from './components/Footer'
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger, SplitText);
function App() {
  return (
    <main>
      <NavBar></NavBar>
      <Hero></Hero>
      <ProductViewer></ProductViewer>
      <ShowCase></ShowCase>
      <Performance></Performance>
      <Features></Features>
      <Highlights></Highlights>
      <Footer></Footer>
    </main>
  );
}

export default App;
