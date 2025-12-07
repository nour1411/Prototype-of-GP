import { Search } from "lucide-react";
import { useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, useDisclosure } from "@heroui/react";
import MapPicker from "../MapPicker/MapPicker";
export default function SearchBar({ 
  placeholder = "Search for medicine or pharmacy...", 
  onSearch 
}) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };
 const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <div className="relative flex items-center">
        <input
          type="text"
          placeholder={placeholder}
          className="w-full px-4 py-3 pr-14 rounded-lg border border-input bg-background"
        />

        <button
          type="button"
          onClick={onOpen}
          className="absolute right-2 bg-cyan-400 rounded-md p-2 text-white"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Select your location</ModalHeader>

              <ModalBody>
                <MapPicker
                  onSelect={(loc) => {
                    console.log(loc);
                  }}
                />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}