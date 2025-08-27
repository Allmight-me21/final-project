import * as React from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Footer() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        <section className="flex ml-40 size-100 gap-6">
                <section className="gallery-item"> <img src="p1.jpg" alt="" className="rounded-2xl hover:border hover:border-orange-700 hover:opacity-50"/></section>
                <section className="gallery-item"> <img src="p2.jpg" alt="" className="rounded-2xl hover:border hover:border-orange-700 hover:opacity-50"/></section>
                <section className="gallery-item"> <img src="p3.jpg" alt="" className="rounded-2xl hover:border hover:border-orange-700 hover:opacity-50"/></section>
                <section className="gallery-item"> <img src="p4.jpg" alt="" className="rounded-2xl hover:border hover:border-orange-700 hover:opacity-50"/></section>
        </section>
      </button>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={[
          {
            src: "shoes1.jpg",
            alt: "image 1",
            width: 3840,
            height: 2560,
            srcSet: [
              { src: "shoes1.jpg", width: 320, height: 213 },
       
            ],
          },
           {
            src: "shoes2.jpg",
            alt: "image 1",
            width: 3840,
            height: 2560,
            srcSet: [
          
              { src: "shoes2.jpg", width: 640, height: 427 },
    
            ],
          },
           {
            src: "shoes3.jpg",
            alt: "image 1",
            width: 3840,
            height: 2560,
            srcSet: [
              
              { src: "shoes3.jpg", width: 1200, height: 800 },
             
            ],
          },
           {
            src: "shoes4.jpg",
            alt: "image 1",
            width: 3840,
            height: 2560,
            srcSet: [
            
              { src: "shoes4.jpg", width: 2048, height: 1365 },
            ],
          },
          // ...
        ]}
      />
      
    </>
  );
}