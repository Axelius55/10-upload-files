import { Injectable, Body, NotFoundException } from '@nestjs/common';
import { existsSync } from 'fs';


@Injectable()
export class UploadFileService {
  uploadFile(file: Express.Multer.File) {
    if(file){
      const response = {
        originalName: file.originalname,
        fileName: file.filename,
      }
      return response;
    }
  }

  uploadFiles(files: Array<Express.Multer.File>){
    const response: any[] = [];
    for (const file of files) {
      const fileUpload = this.uploadFile(file);
      if(fileUpload){
        response.push(fileUpload);
      }
    }
      return response;
  }

  downloadFile(res, fileName: string){

    if(existsSync('./uploads/' + fileName)){
      return res.download('./uploads/' + fileName);
    }
    throw new NotFoundException("File not found");

  }

}
