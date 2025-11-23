import Head from "next/head";
import styles from "../styles/Home.module.css";

import { useState, useEffect } from "react";

export default function Home() {

  const snail_facts = [
    "Snails have thousands of tiny teeth on a ribbon-like tongue called a radula.",
    "Some snails can sleep for up to three years.",
    "They move using a single muscular foot that glides on slime.",
    "Snail slime can stick even underwater.",
    "Many land snails are born with tiny, soft shells.",
    "The largest snail is the giant African land snail—over 30 cm long.",
    "Snails are hermaphrodites, having both male and female organs.",
    "They can regenerate parts of their shell if damaged.",
    "A snail's speed is about 0.03 mph.",
    "Some marine snails have venom powerful enough to harm humans.",
    "Snails use tentacles to see and smell.",
    "Their shells grow in a spiral due to genetics.",
    "Snails can retract entirely into their shells for protection.",
    "Some species hibernate during dry seasons in a process called estivation.",
    "Aquatic snails use gills, while land snails breath through a lung-like cavity.",
    "Snails have poor eyesight but excellent senses of smell and touch.",
    "They leave slime trails that help them navigate terrain.",
    "There are over 40,000 species of snails worldwide.",
    "Snails play a huge role in ecosystems by recycling nutrients.",
    "Certain snails can self-fertilize when mates are scarce."
  ]

  const [fact, setFact] = useState("");

  function gen_fact() {
    return snail_facts[Math.floor(Math.random() * 20)];
  }

  function update_fact() {
    setFact(gen_fact());
  }

  useEffect(update_fact, [])

  return (
    <div className={styles.container}>
      <Head>
        <title>Hair Skin and Snails</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <h1 className={styles.welcome}>Welcome to Hair Skin and Snails</h1>
        <br/>
        <h1>SNAIL FACT!</h1>
        <img className={styles.snail} src="/snail.jpg" height="400px"/>
        <h1>{fact}</h1>
        <button className={styles.GO} onClick={update_fact}>NEW FACT!</button>
      </div>
    </div>
  );
}
