Sistema de Dimensionamento Hidráulico Predial

Descrição

Software completo para dimensionamento de sistemas hidráulicos prediais conforme normas ABNT (NBR 5626, 7229, 8160, 10844, 12209, 13969, 15527).

Funcionalidades

•
✅ Gestão completa de projetos hidráulicos

•
✅ Cálculos de água fria e quente (NBR 5626:2020)

•
✅ Dimensionamento de esgoto sanitário (NBR 8160:1999)

•
✅ Cálculo de águas pluviais (NBR 10844:1989)

•
✅ Dimensionamento de tanques sépticos (NBR 7229:1993)

•
✅ Aproveitamento de chuva (NBR 15527:2019)

•
✅ Estações de tratamento de esgoto (NBR 12209:2011)

•
✅ Interface web moderna e responsiva

•
✅ Resultados técnicos detalhados com referências normativas

Arquitetura

•
Frontend: React + Vite + TailwindCSS + Shadcn/ui

•
Backend: Flask + SQLAlchemy + SQLite

•
Comunicação: API REST

Instalação

Pré-requisitos

•
Python 3.11+

•
Node.js 20+

•
pnpm (ou npm)

Backend (Flask)

Bash


cd hidraulico_backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate  # Windows
pip install -r requirements.txt
python src/main.py


Frontend (React)

Bash


cd hidraulico_frontend
pnpm install
pnpm run dev


Uso

1.
Acesse http://localhost:5173

2.
Crie um novo projeto na aba "Dados do Projeto"

3.
Preencha as informações da edificação

4.
Execute os cálculos na aba "Cálculos"

5.
Visualize os resultados na aba "Resultados"

Estrutura do Projeto

Backend (hidraulico_backend/)

•
src/main.py - Aplicação Flask principal

•
src/models/ - Modelos de dados (SQLAlchemy)

•
src/routes/ - Rotas da API REST

•
src/services/ - Lógica de cálculos hidráulicos

•
src/database/ - Banco de dados SQLite

Frontend (hidraulico_frontend/)

•
src/App.jsx - Componente principal

•
src/components/ui/ - Componentes de interface

•
vite.config.js - Configuração do Vite com proxy para API

Tecnologias Utilizadas

•
Python: Flask, SQLAlchemy, Flask-CORS

•
JavaScript: React, Vite, TailwindCSS

•
UI Components: Shadcn/ui (Button, Card, Input, Select, Tabs)

•
Banco de Dados: SQLite

•
Comunicação: Fetch API com proxy Vite

Desenvolvimento

O sistema foi desenvolvido seguindo as melhores práticas:

•
Arquitetura modular e escalável

•
Separação clara entre frontend e backend

•
API RESTful bem estruturada

•
Interface responsiva e moderna

•
Cálculos baseados rigorosamente nas normas ABNT

Suporte

Sistema desenvolvido para dimensionamento profissional de instalações hidráulicas prediais.

