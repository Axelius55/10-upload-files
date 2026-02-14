import { ConflictException, Module } from '@nestjs/common';
import { UploadFileService } from './upload-file.service';
import { UploadFileController } from './upload-file.controller';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@Module({
  imports: [
    MulterModule.register({
      //dest: './uploads',
      limits: {
        fileSize: 2 * 1024 * 2024,
      },
      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
          return callback(new ConflictException("Only image files are allowed!"), false);
        }
        callback(null, true);
      },
      storage: diskStorage({
        destination: (req, file, callback) => {
          callback(null, './uploads')
        },
        filename: (req, file, callback) => {
          let fileName = file.originalname.split('.');
          fileName = fileName.slice(0, fileName.length -1);
          const fileNameExt = fileName.join('.');
          if(file.mimetype){
            const fileExt = file.mimetype.split('/')[1];
            callback(null, fileNameExt + '-' + Date.now() + '.' + fileExt);
          }else{
            callback(null, fileNameExt + '-' + Date.now());
          }

        }
      })
    }),
  ],
  controllers: [UploadFileController],
  providers: [UploadFileService],
})
export class UploadFileModule {}
