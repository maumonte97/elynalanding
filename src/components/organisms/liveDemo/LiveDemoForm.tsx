import Image from 'next/image';
import styles from './LiveDemoForm.module.css';

interface LiveDemoFormProps {
  formData: {
    nombre: string;
    email: string;
    telefono: string;
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function LiveDemoForm({ formData, onInputChange }: LiveDemoFormProps) {
  return (
    <div className={styles.formContainer}>
      <div className={styles.agentHeader}>
        <div className={styles.agentAvatar}>
          <div className={styles.agentImage}>
            <Image
              src="/assets/svg/casual-life-3d-14 1.svg"
              alt="Demo Agent"
              width={200}
              height={700}
            />
          </div>
        </div>
        <div className={styles.agentInfo}>
          <h3 className={styles.agentName}>Demo Agente IA</h3>
          <p className={styles.agentRole}>Representante de Autocalls</p>
          <div className={styles.agentLanguage}>
            <div className={styles.flagIcon}>
              <Image
                src="/assets/svg/Flag_of_Mexico.svg (1) 2.svg"
                alt="Mexico Flag"
                width={20}
                height={20}
              />
            </div>
            <span className={styles.languageText}>Idioma: Español</span>
          </div>
        </div>
      </div>

      <div className={styles.inputs}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={onInputChange}
          className={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="E-mail"
          value={formData.email}
          onChange={onInputChange}
          className={styles.input}
        />
        <div className={styles.phoneInput}>
          <Image
            src="/assets/svg/Flag_of_Mexico.svg (1) 1.png"
            alt="Mexico"
            width={20}
            height={15}
          />
          <input
            type="tel"
            name="telefono"
            placeholder="812 009 4562"
            value={formData.telefono}
            onChange={onInputChange}
            className={styles.phoneField}
          />
        </div>
      </div>

      <p className={styles.note}>
        La llamada finalizará automáticamente después de 5 minutos
      </p>
    </div>
  );
}
