import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Cards from "./Cards";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="slick-arrow slick-next  dark:bg-amber-50 dark:text-black"
      style={{ right: 10, zIndex: 1, cursor: "pointer" }}
      onClick={onClick}
    >
      ▶
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="slick-arrow slick-prev dark:bg-amber-50 dark:text-black"
      style={{ left: 10, zIndex: 1, cursor: "pointer" }}
      onClick={onClick}
    >
      ◀
    </div>
  );
}

export default function Freebook() {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getBook = async() => {
      try{
        const res = await axios.get("http://localhost:4000/book");
        console.log(res.data);
        setBook(res.data.filter((data) => data.category === "Free"));
      }
      catch(error) {
        console.log(error);
      }
    };
    getBook();
  },[]);

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-4 px-4">
        <h1 className="font-semibold text-xl pb-2 mt-3 mx-15">
          Free offered courses
        </h1>
      </div>
      <div>
        <Slider {...settings}>
          {book.map((item) => (
            <Cards item={item} key={item.id} />
          ))}
        </Slider>
      </div>
    </>
  );
}
