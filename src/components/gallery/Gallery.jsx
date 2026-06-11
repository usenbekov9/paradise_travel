import { useState } from 'react';
import SectionTitle from '../common/SectionTitle';
import GalleryItem from './GalleryItem';
import Modal from '../common/Modal';
import { GALLERY_IMAGES } from '../../utils/constants';

export default function Gallery({ images = GALLERY_IMAGES, title, subtitle, description }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {title ? (
          <SectionTitle subtitle={subtitle} title={title} description={description} />
        ) : (
          <SectionTitle
            subtitle="Gallery"
            title="Captivating Moments"
            description="Glimpses of the stunning landscapes and experiences awaiting you."
          />
        )}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <GalleryItem
              key={index}
              src={src}
              alt={`Kyrgyzstan gallery ${index + 1}`}
              index={index}
              onClick={() => setSelectedImage(src)}
            />
          ))}
        </div>
      </div>

      <Modal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        title="Gallery"
      >
        {selectedImage && (
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="w-full rounded-xl"
          />
        )}
      </Modal>
    </section>
  );
}
