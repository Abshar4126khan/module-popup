import React, { useRef } from "react";
import { X, Download } from "lucide-react";

const Modals = ({ onClose }) => {
  const modalRef = useRef();

  const closeModel = (e) => {
    if (modalRef.current === e.target) {
      onClose();
    }
  };

  return (
    <div
      ref={modalRef}
      onClick={closeModel}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center"
    >
      <div className="relative bg-purple-800 flex flex-col items-center py-6 px-10 rounded-xl text-white">
        <button className="absolute right-2 -top-11 cursor-pointer bg-transparent border rounded-full p-1">
          <X color="white" onClick={onClose} />
        </button>

        <h1 className="font-bold text-2xl">DOWNLOAD FREE EBOOK</h1>

        <p className="text-lg mt-2 font-semibold text-center">
          Want to Learn How to Crack <br /> Web Development Interviews <br />
          Like a Pro!
        </p>

        <input
          type="text"
          placeholder="Enter your email"
          className="bg-white border px-3 rounded mt-5 py-2 text-gray-800 outline-none w-full"
        />

        <button className="flex items-center justify-center gap-2 mt-5 bg-black px-5 py-2 rounded-lg">
          <Download />
          Download eBook
        </button>
      </div>
    </div>
  );
};

export default Modals;
