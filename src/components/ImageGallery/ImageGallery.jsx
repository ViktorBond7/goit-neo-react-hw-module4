import { useEffect, useRef } from "react";
import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

const ImageGallery = ({ data, onImgClick, setRefImg }) => {
  const refImg = useRef(null);

  useEffect(() => {
    if (!refImg.current) return;
    const height = refImg.current.offsetHeight;
    setRefImg(height);
  }, [setRefImg]);

  return (
    <>
      <ul className={css.list}>
        {data.map((image, i) => (
          <li className={css.item} key={image.id} ref={i === 0 ? refImg : null}>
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
