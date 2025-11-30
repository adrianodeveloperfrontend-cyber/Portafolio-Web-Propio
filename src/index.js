import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
import "./responsive.css";
import { Header } from "./components/Header";
import { Content } from "./components/Content";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Proyects";
import { Contact } from "./components/Contact";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <>
    <Header />
    <Content />
    <Skills />
    <Projects />
    <Contact />
  </>
);
