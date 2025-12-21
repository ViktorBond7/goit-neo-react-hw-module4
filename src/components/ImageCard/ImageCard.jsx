import css from "./ImageCard.module.css";

const ImageCard = ({ image, onClick }) => {
  return (
    <>
      <div>
        <img
          className={css.img}
          src={image.urls.small}
          alt={image.description}
          onClick={onClick}
        />
      </div>
    </>
  );
};

export default ImageCard;
