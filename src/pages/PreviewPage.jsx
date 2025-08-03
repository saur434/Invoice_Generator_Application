import { useContext, useRef, useState } from "react";
import { templates } from "../assets/assets";

import InvoicePreview from "../components/InvoicePreview";
import { AppContext } from "../context/Appcontext";
import { Await, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import {saveInvoice} from "../service/InvoiceService";
const PreviewPage = () => {
  const PreviewRef =useRef();
  const {invoiceData,selectedTemplate, setSelectedTemplate, baseURL} =   useContext(AppContext);
  const [loading, setLoading] = useState(false);
   const navigate = useNavigate();
  const handleSaveAndExit = async() => {
    
        try{
            setLoading(true);
            const payload = {
                ...invoiceData,
                template: selectedTemplate

            };
            const response = await saveInvoice(baseURL, payload);
            if(response.status === 200)
            {
                toast.success("Invoice Saved Successfully");
                navigate("/dashboard")
            }
            else{
               
                 toast.error("Something went wrong");
            }

        }
        catch(error){
            console.log(error);
            toast.error("Failed to save Invoice", error.message);
        }
        finally{
           setLoading(false);
        }
  }
  return (
        <div className="previewpage container-fluid d-flex flex-column p-3 min-vh-100">
            <div className="d-flex flex-column align-items-center mb-4 gap-3">
                {/* List of Template Button */}
                <div className="d-flex gap-2 flex-wrap justify-content-center" >
                    {templates.map(({id, label})=>( 
                        <button
                            key={id}
                            onClick={() => setSelectedTemplate(id)}
                            className={`btn btn-sm rounded-pill p-2 ${selectedTemplate === id
                                    ? "btn-warning"
                                    : "btn-outline-secondary"
                                }`}
                            style={{ height: "38px", minWidth: "100px" }}
                        >
                            {label}
                        </button>
                   ))}
                </div>
                {/* List of action button */}
                <div className="d-flex gap-2 flex-wrap justify-content-center">
                    <button  className="btn btn-primary d-flex align-items-center justify-content-center"
                         onClick={handleSaveAndExit}
                             disabled={loading}> 
                             {loading && <Loader2 className="me-2 spin-animation" size={18} />}
                                {loading ? "Saving..." : "Save and Exit"}</button>
                    <button className="btn btn-danger">Delete Invoice</button>
                    <button className="btn btn-secondary">Back to Dashboard</button>
                    <button className="btn btn-info">Send Invoice</button>
                     <button className="btn btn-success d-flex align-items-center justify-content-center">Download PDF</button>
                </div>
                {/* Displaying the Template/PDF */}
                <div className="flex-grow-1 overflow-auto d-flex justify-content-center align-items-start bg-light py-3">
                    <div ref={PreviewRef} className="invoice-preview">
                        <InvoicePreview
                            invoiceData={invoiceData}
                            template={selectedTemplate} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PreviewPage;