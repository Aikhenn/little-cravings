import { ImagePlusIcon, UploadIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useRef, useState } from "react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
interface AttachmentProps {

  onChange: (file: File | null) => void;
}


function ImageAttachment({ onChange } : AttachmentProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  return (
    <>
    <input 
      ref={inputRef}
      type="file"
      accept="image/*"
      className="hidden" 
      onChange={(event) => {
        const file = event.target.files?.[0] ?? null;
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setFile(file);
        setPreviewUrl(file ? URL.createObjectURL(file) : null);
        onChange?.(file);
      }}
    />
     {file && previewUrl ? (

      <div className=" items-center justify-center">
        <Attachment className="w-full">
          <AttachmentMedia variant="image">
            <img src={previewUrl} alt={file.name} />
          </AttachmentMedia>
          <AttachmentContent>

            <AttachmentTitle>{file.name}</AttachmentTitle>
            <AttachmentDescription>
              {Math.round(file.size / 1024)} KB
            </AttachmentDescription>
          </AttachmentContent>

          <AttachmentActions>
          <AttachmentAction
              size="default"
              onClick={() => {
                URL.revokeObjectURL(previewUrl);
                setFile(null);
                setPreviewUrl(null);
                if (inputRef.current) inputRef.current.value = "";
                onChange(null);
              }}
            >
              <XIcon/>
            </AttachmentAction>
                      </AttachmentActions>
                      <AttachmentTrigger
              render={
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${file.name}`}
                />
              }
            />
        </Attachment>
      </div>

     ): (

        <Button 
        type="button"
        variant="outline" 
        onClick={() => inputRef.current?.click()}
        className=" bg-white border-2 border-dashed flex flex-col w-full h-3/4 justify-center items-center"
      >
        <UploadIcon className="w-12 h-12" />
        <p>{file ? file.name : "Tap to upload a file"}</p> 
        
      </Button>
     

     )}
    
    </>
  );
}

export default ImageAttachment;