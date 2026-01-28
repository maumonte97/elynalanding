import styles from './LiveDemoCopy.module.css';

export function LiveDemoCopy() {
  return (
    <div className={styles.copy}>
      <h2 className={styles.title}>
        Prueba gratis cómo funciona una{' '}
        <span className={styles.highlight}>llamada con IA</span> en tiempo real
      </h2>

      <p className={styles.paragraph}>
        Descubre por qué miles de empresas están usando agentes de voz con IA para
        automatizar llamadas, confirmar citas y atender clientes 24/7.
      </p>

      <p className={styles.paragraph}>
        Solo llena tus datos y recibe una llamada de demostración al instante.
      </p>

      <p className={styles.paragraphOrange}>
        Nuestro agente virtual está entrenado para explicarte el servicio y mostrarte
        cómo puede agendar, responder y conversar de manera totalmente natural.
      </p>
    </div>
  );
}
