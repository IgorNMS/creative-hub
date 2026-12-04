import React from "react";
import clsx from "clsx";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "../components/HomepageFeatures";
import styles from "./index.module.css";
import Background from "../components/Background";
import { Analytics } from "@vercel/analytics/react";
import CEO from "../components/CEO";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";

function HomepageHeader() {
  void CEO();
  return (
    <header className={clsx("hero hero--black", styles.heroBanner)}>
      <Background>
        <div className="container">
          <p className="hero__subtitle">
            <Translate>
              Bem vindo ao meu pequeno espaço na internet, onde compartilho meus projetos e experiências. 
              Sinta-se à vontade para explorar e conhecer mais sobre meu trabalho!
            </Translate>
          </p>
        </div>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="docs">
            <Translate>Confira meus projetos!!</Translate>
          </Link>
        </div>
      </Background>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <Analytics />
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
