import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import getFotos from "./components/apiUnsplash";
import { Toaster } from "react-hot-toast";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState([]);
  const [isLoader, setIsLoader] = useState(false);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [imageModal, setImageModal] = useState(null);
  const [itemHeight, setItemHeight] = useState(null);

  useEffect(() => {
    document.body.style.overflow = modalIsOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalIsOpen]);

  useEffect(() => {
    if (!searchQuery.length) return;

    const fetchImages = async () => {
      setIsLoader(true);
      setError(false);

      try {
        const [images, totalPages] = await getFotos(searchQuery, page);
        setData((prev) => [...prev, ...images]);
        setTotalPages(totalPages);
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setIsLoader(false);
      }
    };

    fetchImages();
  }, [searchQuery, page]);

  useEffect(() => {
    if (!itemHeight || page === 1) return;
    window.scrollBy({
      top: itemHeight * 2,
      behavior: "smooth",
    });
  }, [data]);

  const handleSearch = (query) => {
    if (searchQuery !== query) {
      setData([]);
      setPage(1);
    }
    setSearchQuery(query);
  };

  const fetchMore = () => {
    setPage(page + 1);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const openModal = (image) => {
    setModalIsOpen(true);
    setImageModal(image);
  };

  const handleItemHeight = (ref) => {
    setItemHeight(ref);
  };

  return (
    <div>
      <SearchBar handleSearch={handleSearch} loader={isLoader} />
      <div className="container-galery">
        <Toaster position="top-right" />
        {data.length > 0 && (
          <ImageGallery
            data={data}
            onImgClick={openModal}
            setRefImg={handleItemHeight}
          />
        )}
        <div className="load-more-wrapper">
          {isLoader ? (
            <Loader />
          ) : (
            data.length > 0 &&
            page < totalPages && <LoadMoreBtn fetchMore={fetchMore} />
          )}
        </div>
        {error && <ErrorMessage />}
      </div>
      <ImageModal
        modalIsOpen={modalIsOpen}
        closeModal={closeModal}
        dataImage={imageModal}
      />
    </div>
  );
}

export default App;
