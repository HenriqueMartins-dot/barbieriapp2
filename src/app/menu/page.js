"use client";

import Link from "next/link";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import AuthGuard from "../../components/AuthGuard";
import { useRouter } from "next/navigation";

export default function Menu() {
  const [acesso, setAcesso] = useState("");
  const router = useRouter();

  useEffect(() => {
    const tipo = localStorage.getItem("acesso");
    setAcesso(tipo);
  }, []);

  const sair = () => {
    localStorage.removeItem("acesso");
    localStorage.removeItem("escola_id");
    localStorage.removeItem("token");
    router.replace("/");
  };

  return (
    <AuthGuard>
      <div className={styles.menuPage}>
      <main className={styles.content}>
        <div className={styles.hero}>
          <p className={styles.eyebrow}>Painel principal</p>
          <h1>Bem-vindo ao Sistema Escolar</h1>
          <p>Escolha a área que deseja acessar para continuar o trabalho.</p>
          <button type="button" className={styles.logout} onClick={sair}>Sair</button>
        </div>

        <nav className={styles.navbar}>
          {acesso === "secretaria" && (
            <>
              <Link href="/lista" className={styles.navCard}>
                <span className={styles.navTitle}>Lista de Alunos</span>
                <span className={styles.navDescription}>Visualize e acompanhe o cadastro escolar.</span>
              </Link>

              <Link href="/adicionar" className={styles.navCard}>
                <span className={styles.navTitle}>Adicionar Alunos</span>
                <span className={styles.navDescription}>Cadastre novos alunos com rapidez.</span>
              </Link>

              <Link href="/lista_funcionarios" className={styles.navCard}>
                <span className={styles.navTitle}>Lista de Funcionários</span>
                <span className={styles.navDescription}>Gerencie informações de pessoal.</span>
              </Link>
            </>
          )}

          {(acesso === "secretaria" || acesso === "funcionario") && (
            <>
              <Link href="/funcionarios" className={styles.navCard}>
                <span className={styles.navTitle}>Ponto</span>
                <span className={styles.navDescription}>Registre e acompanhe o ponto do dia.</span>
              </Link>

              <Link href="/criancas" className={styles.navCard}>
                <span className={styles.navTitle}>Quantidade de crianças</span>
                <span className={styles.navDescription}>Registre as quantidades por sala e período.</span>
              </Link>
            </>
          )}
        </nav>
      </main>
      </div>
    </AuthGuard>
  );
}