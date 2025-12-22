import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

const ImageGallery = ({ data, onImgClick, setRefImg }) => {
  const setItemRef = (node) => {
    if (!node) return;
    const height = node.offsetHeight;
    setRefImg(height);
  };
  return (
    <>
      <ul className={css.list}>
        {data.map((image, i) => (
          <li
            className={css.item}
            key={image.id}
            ref={i === 0 ? setItemRef : null}
          >
            <div>
              <ImageCard image={image} onClick={() => onImgClick(image)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ImageGallery;
