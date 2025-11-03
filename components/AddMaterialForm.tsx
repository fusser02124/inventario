import React, { useState } from 'react';
import Card from './common/Card';
import { PlusIcon, CameraIcon } from './icons';
import CameraModal from './CameraModal';

interface AddMaterialFormProps {
  onAddMaterial: (data: { name: string; imageUrl?: string }) => void;
}

const AddMaterialForm: React.FC<AddMaterialFormProps> = ({ onAddMaterial }) => {
  const [materialName, setMaterialName] = useState('');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapture = (imageDataUrl: string) => {
    setImagePreview(imageDataUrl);
    setIsCameraOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (materialName.trim()) {
      onAddMaterial({ name: materialName, imageUrl: imagePreview });
      setMaterialName('');
      setImagePreview(undefined);
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <>
      <Card title="Añadir Nuevo Material">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="materialName" className="block text-sm font-medium text-gray-700">
              Nombre del Material
            </label>
            <input
              type="text"
              id="materialName"
              value={materialName}
              onChange={(e) => setMaterialName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Ej: Llave Inglesa 10mm"
              required
            />
          </div>

          {imagePreview && (
            <div className="flex flex-col items-center">
              <img src={imagePreview} alt="Vista previa" className="h-32 w-32 rounded-lg object-cover mb-2 border" />
              <button type="button" onClick={() => {setImagePreview(undefined); if(fileInputRef.current) fileInputRef.current.value = "";}} className="text-sm text-red-600 hover:text-red-800">Quitar imagen</button>
            </div>
          )}

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">
                Foto del Material (Opcional)
             </label>
             <div className="grid grid-cols-2 gap-2">
                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer text-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                    Subir Foto
                </label>

                <button
                    type="button"
                    onClick={() => setIsCameraOpen(true)}
                    className="flex justify-center items-center gap-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                    <CameraIcon className="w-5 h-5" />
                    Tomar Foto
                </button>
             </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusIcon className="w-5 h-5" />
            Añadir Material
          </button>
        </form>
      </Card>
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCapture}
      />
    </>
  );
};

export default AddMaterialForm;