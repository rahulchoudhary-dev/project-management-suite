import PromptDetailModal from '../../AiPromptDetailsModel.jsx';
import styles from '../../../Screen.module.css';
import QRModal from '../../qr-bot.jsx';
import Image from 'next/image';

const AgentDeails = (props) => {
  const {
    descriptionToggle,
    selectedAgent,
    handlePromptOpen,
    getQRCode,
    isModalOpen,
    isPromptModalOpen,
    handlePromptCloseModal,
    aiPromptData,
    dataToShowInModal,
    handleCloseModal,
    qrImage,
    descriptionState,
    workflowLinkIcon,
    articleSvgIcon,
    agentRuntime,
  } = props;
  return (
    <>
      <div className={styles.tileReadOnly01Enabled}>
        <div className={styles.frameGroup}>
          <div className={styles.hannahRevopsParent} onClick={descriptionToggle}>
            <div className={styles.performanceAnalytics}> {selectedAgent.fields['Agent Name']}</div>
            <div className={styles.eiq17940}>(e)IQ: {agentRuntime || 5000}</div>
          </div>
          <div className={styles.tag01DefaultBlue01EParent}>
            <div className={styles.tag01DefaultBlue01E}>
              <Image
                className={styles.iconJamIconsOutlineL}
                alt=""
                src={workflowLinkIcon}
                width="150"
              />
              <a
                href={selectedAgent.fields['Workflow link']}
                target="_blank"
                className={styles.labelText}
              >
                Workflow
              </a>
            </div>
            <div className={styles.tag01DefaultBlue01E1}>
              <Image
                className={styles.iconJamIconsOutlineL}
                alt=""
                src={articleSvgIcon}
                width="150"
              />
              <button className={styles.labelText1} onClick={() => handlePromptOpen(selectedAgent)}>
                AI Prompts
              </button>
            </div>

            <PromptDetailModal
              isOpen={isPromptModalOpen}
              onClose={handlePromptCloseModal}
              aiPromptData={aiPromptData}
              selectedAgent={dataToShowInModal}
            />

            <div className={styles.tag01DefaultBlue01E1}>
              <button
                className={styles.labelText1}
                target="_blank"
                onClick={() => getQRCode(selectedAgent)}
              >
                Get QR
              </button>
            </div>

            <QRModal isOpen={isModalOpen} onClose={handleCloseModal} qrImage={qrImage} />
          </div>
        </div>
        {descriptionState && (
          <div className={styles.heyThereThisContainer}>
            <p className={styles.heyThereThis}>
              Hey there, this is {selectedAgent.fields['Agent Name']}
            </p>
            <p className={styles.hannahConnectsDirectly}>
              {selectedAgent.fields['Agent Description']}
            </p>
          </div>
        )}
      </div>
    </>
  );
};
export default AgentDeails;
