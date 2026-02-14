import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, Response } from '@nestjs/common';
import { UploadFileService } from './upload-file.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('upload-file')
export class UploadFileController {
  constructor(private readonly uploadFileService: UploadFileService) {}



  @Post()
  @ApiOperation({
    description: "Upload a single file. Only image files are allowed and the maximum file size is 2MB.",
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        }
      }
    }
  })
  @ApiResponse({
    status: 201,
    description: "The file has been successfully uploaded.",

  })
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return this.uploadFileService.uploadFile(file);
  }

  @Post('upload-files')
  @ApiOperation({
    description: "Upload multiple files. Only image files are allowed and the maximum file size is 2MB for each file.",
  })
  @ApiResponse({
    status: 201,
    description: "The files have been successfully uploaded.",
    
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'array',
          items: {
            type: 'string',
          },
          format: 'binary',
        }
      }
    }
  })
  @UseInterceptors(FilesInterceptor('files'))
  uploadFiles(@UploadedFiles() files: Array<Express.Multer.File>){
    console.log(files);
    return this.uploadFileService.uploadFiles(files);
  }

  
  @Get('download')
  @ApiOperation({
    description: "Download a file by providing the filename in the request body.",
  })
  @ApiResponse({
    status: 201,
    description: "The file has been successfully downloaded.",
    
  })
  @ApiResponse({
    status: 409,
    description: "File not found.",
  })
  downloadFiles(@Response() res, @Body() body: any){
    console.log("response: ", res);
    console.log("body: ",body);
    return this.uploadFileService.downloadFile(res, body.filename);
  }
}
