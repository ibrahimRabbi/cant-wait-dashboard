
import React, { useRef, useState } from 'react';
import { BiPlus } from 'react-icons/bi';

const PhotoUploader = ({ title, setImage, image }) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(image || null);

  const handleCardClick = () => {
    fileInputRef.current?.click(); // trigger hidden file input
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file); // pass the selected file to parent component
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  return (
    <div>
      <div
        className="w-[365px] h-[250px] bg-gray-50 border border-dashed border-zinc-400 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-100 transition overflow-hidden"
        onClick={handleCardClick}
      >
        {preview ? (
          <img
            src={preview}
            alt="preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="space-y-2 text-gray-500">
            <div className="w-10 mx-auto h-10 border-2 border-dashed border-gray-500 rounded-full flex items-center justify-center">
              <BiPlus className="w-4 h-4 text-gray-500" />
            </div>
            <p className="text-center text-sm">{title}</p>
          </div>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default PhotoUploader;