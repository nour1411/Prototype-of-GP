import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from "lucide-react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import Login from '../Login/Login';
export default function Navbar() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
   <>
   <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to={'home'} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="flex items-center justify-center w-8 h-8 bg-cyan-400 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-foreground">PAIS</span>
            <span className="text-xs font-semibold text-cyan-400">A.I. System</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to={'home'} className="text-sm font-medium text-foreground hover:text-cyan-400 transition-colors">
            Home
          </Link>
          <Link to={'about'} className="text-sm font-medium text-foreground hover:text-cyan-400 transition-colors">
            About
          </Link>
          
          <Link to={'contact'} className="text-sm font-medium text-foreground hover:text-cyan-400 transition-colors">
            Contact
          </Link>
          <Link to={'inventory'} className="text-sm font-medium text-foreground hover:text-cyan-400 transition-colors">
            Inventory
          </Link>
        </div>

      
        <Button className='bg-cyan-400 text-white px-4 py-2 rounded-lg text-sm  font-medium hover:bg-cyan-500 transition-colors' onPress={onOpen}>  Get Started</Button>
      <Modal
        isDismissable={false}
        isKeyboardDismissDisabled={true}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Login </ModalHeader>
              <ModalBody>
               <Login/>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
      </nav>
    </header>
   
   
   </>
  )
}
