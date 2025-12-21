import Modal from "react-modal";
import css from "./ImageModal.module.css";

Modal.setAppElement("#root");

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

const ImageModal = ({ modalIsOpen, closeModal, dataImage }) => {
  return (
    <div className={css.containerModal}>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Image Modal"
      >
        {modalIsOpen && (
          <>
            <img
              className={css.icon}
              src={dataImage.urls.regular}
              alt={dataImage.description}
            />
            <p>{dataImage.user.name}</p>
          </>
        )}
      </Modal>
    </div>
  );
};

export default ImageModal;
