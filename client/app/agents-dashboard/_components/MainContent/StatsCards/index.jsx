import Image from 'next/image';
import styles from '../../../Screen.module.css';

const ExecutionCards = (props) => {
  const { selectedAgent, totalExecutionImage, codePenImage, trendingDown } = props;
  return (
    <>
      <div className={styles.tileReadOnly01EnabledGroup}>
        <div className={styles.tileReadOnly01Enabled1}>
          <div className={styles.totalExecutionParent}>
            <div className={styles.totalExecution}>Total Execution</div>
            <Image className={styles.iconFeathericonsZap} alt="" src={totalExecutionImage} />
          </div>
          <div className={styles.div11}>{selectedAgent.fields['Total executions']}</div>
        </div>

        <div className={styles.frameChild} />

        <div className={styles.tileReadOnly01Enabled2}>
          <div className={styles.totalExecutionParent}>
            <div className={styles.totalExecution}>Success</div>
            <Image className={styles.iconFeathericonsZap} alt="" src={codePenImage} />
          </div>
          <div className={styles.div11}>{selectedAgent.fields['Success percentage']}</div>
        </div>

        <div className={styles.frameChild} />

        <div className={styles.tileReadOnly01Enabled2}>
          <div className={styles.totalExecutionParent}>
            <div className={styles.totalExecution}>Failure</div>
            <Image className={styles.iconFeathericonsZap} alt="" src={trendingDown} />
          </div>
          <div className={styles.div11}>{selectedAgent.fields['Failure percentage']}</div>
        </div>

        <div className={styles.frameChild} />

        <div className={styles.tileReadOnly01Enabled2}>
          <div className={styles.totalExecutionParent}>
            <div className={styles.unsuccessful}>Unsuccessful</div>
            <Image className={styles.iconFeathericonsZap} alt="" src={trendingDown} />
          </div>
          <div className={styles.div11}>{selectedAgent.fields['Unsuccesful finished number']}</div>
        </div>
      </div>
    </>
  );
};
export default ExecutionCards;
