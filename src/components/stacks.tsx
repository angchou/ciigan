"use client";

import { useTranslation } from "react-i18next";

import cplusplus from "../assets/cplusplus.svg";
import css from "../assets/css.svg";
import html from "../assets/html.svg";
import java from "../assets/java.svg";
import javascript from "../assets/javascript.svg";
import typescript from "../assets/typescript.svg";
import mysql from "../assets/mysql.svg";
import postgresql from "../assets/postgresql.svg";
import oracle from "../assets/oracle.svg";
import node from "../assets/node.svg";
import react from "../assets/react.svg";
import vue from "../assets/vue.svg";
import tailwind from "../assets/tailwind.svg";
import python from "../assets/python.svg";
import rLang from "../assets/r.svg";
import spring from "../assets/springboot.svg";
import jwt from "../assets/jwt.svg";
import oauth2 from "../assets/oauth2.svg";
import git from "../assets/git.svg";
import docker from "../assets/docker.svg";
import figma from "../assets/figma.svg";
import drawio from "../assets/drawio.svg";
import powerbi from "../assets/powerbi.svg";
import excel from "../assets/excel.svg";
import trello from "../assets/trello.svg";
import notion from "../assets/notion.svg";
import uml from "../assets/uml.svg";

const tech_stacks = [
  {
    name: "front-end",
    type: "technology",
    list: [
      { key: "react", label: "React", src: react },
      { key: "vue", label: "Vue.js", src: vue },
      { key: "tailwind", label: "Tailwind CSS", src: tailwind },
      { key: "typescript", label: "TypeScript", src: typescript },
      { key: "javascript", label: "JavaScript", src: javascript },
      { key: "html", label: "HTML", src: html },
      { key: "css", label: "CSS", src: css },
    ],
  },
  {
    name: "back-end",
    type: "technology",
    list: [
      { key: "java", label: "Java", src: java },
      { key: "node", label: "Node.js", src: node },
      { key: "python", label: "Python", src: python },
      { key: "r", label: "R", src: rLang },
      { key: "cplusplus", label: "C++", src: cplusplus },
      { key: "spring", label: "Spring Boot", src: spring },
    ],
  },
  {
    id: "database",
    name: "database",
    type: "management",
    list: [
      { key: "mysql", label: "MySQL", src: mysql },
      { key: "postgresql", label: "PostgreSQL", src: postgresql },
      { key: "oracle", label: "Oracle Database", src: oracle },
    ],
  },
  {
    name: "business analysis",
    type: "analysis",
    list: [
      { key: "uml", label: "UML / BPMN", src: uml },
      { key: "figma", label: "Figma", src: figma },
      { key: "drawio", label: "Draw.io", src: drawio },
      { key: "powerbi", label: "Power BI", src: powerbi },
      { key: "excel", label: "Excel", src: excel },
      { key: "trello", label: "Trello", src: trello },
      { key: "notion", label: "Notion", src: notion },
    ],
  },
  {
    name: "devops & tools",
    type: "tools",
    list: [
      { key: "git", label: "Git / GitHub", src: git },
      { key: "docker", label: "Docker", src: docker },
    ],
  },
  {
    name: "security",
    type: "security",
    list: [
      { key: "jwt", label: "JSON Web Token", src: jwt },
      { key: "oauth2", label: "OAuth 2.0", src: oauth2 },
    ],
  },
];

export default function Stacks() {
  const { t } = useTranslation("stacks");

  return (
    <div
      id="stacks"
      className="border-b border-[var(--border-color)] flex justify-center w-full px-4 sm:px-6"
    >
      <div className="border-x border-[var(--border-color)] py-6 sm:py-10 px-4 sm:px-8 w-full max-w-[1440px] flex justify-center">
        <div className="flex w-full flex-col gap-6 md:gap-8 max-w-6xl cursor-default">
          <h1 className="font-bungee text-2xl sm:text-3xl font-bold text-[var(--text-hover)]">
            {t("title")}
          </h1>

          <div className="grid grid-cols-1 min-[1270px]:grid-cols-2 gap-4 w-full">
            {tech_stacks.map((stack, index) => {
              return (
                <div
                  key={index}
                  className="relative flex flex-col justify-between py-5 px-6 border border-[var(--border-color)] bg-[var(--background-color)] rounded-xl cursor-default w-full"
                >
                  <div className="flex items-center justify-between">
                    <h1 className="uppercase text-lg sm:text-xl font-bold tracking-wider text-[var(--text-color)] transition-colors">
                      {stack.name}
                    </h1>
                    <span className="text-[10px] font-semibold opacity-40 uppercase tracking-widest px-2 py-0.5 border border-[var(--border-color)] rounded-md">
                      {t("types." + stack.type)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-6 w-full bg-[var(--background-hover)] px-4 py-3.5 rounded-lg">
                    {Object.entries(stack.list).map(([key, item], imgIndex) => (
                      <div
                        key={imgIndex}
                        className="relative group/icon flex items-center justify-center p-1.5 rounded-md"
                      >
                        <img
                          src={item.src.src}
                          alt={key}
                          className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover/icon:scale-110"
                        />

                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/icon:opacity-100 transition-opacity text-sm duration-200 bg-black/80 text-white font-semibold px-2 py-0.5 rounded pointer-events-none capitalize whitespace-nowrap z-10 border border-white/10">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
