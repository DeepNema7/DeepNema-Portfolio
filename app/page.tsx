"use client";

import React, { useEffect, useMemo, useState } from "react";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  details: string;
  tech: string[];
  result: string;
  link: string;
};

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "MARKETPULSE AI",
    category: "AI / FINTECH / FULL STACK",
    description:
      "A production-focused market intelligence platform that combines financial data, analytics, forecasting, authentication and Generative AI insights.",
    details:
      "Built around a FastAPI backend with market APIs, historical data, crypto data, PostgreSQL persistence, SQLAlchemy, JWT authentication, Alembic migrations, caching, rate limiting, CORS, logging and AI-assisted market analysis.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "React",
      "Gemini",
      "JWT",
      "YFinance",
    ],
    result: "Production-style AI market product",
    link: "https://github.com/DeepNema7/MarketPulseAI",
  },
  {
    number: "02",
    title: "DOCUMIND AI",
    category: "GENERATIVE AI / RAG",
    description:
      "A document intelligence system that lets users ask questions about private documents using retrieval-augmented generation.",
    details:
      "Uses embeddings, vector search and LLMs to retrieve relevant document context before generating answers. Designed for document Q&A, knowledge discovery and grounded responses.",
    tech: ["Python", "RAG", "FAISS", "Embeddings", "LLMs", "Streamlit"],
    result: "Context-aware document Q&A",
