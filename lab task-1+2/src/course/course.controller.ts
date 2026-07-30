import {
  Body,Controller,Delete,Get,Param,Patch,Post,Put,
} from '@nestjs/common';

import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import {
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';

import { diskStorage } from 'multer';

import type { Express } from 'express';

@Controller('course')
export class CourseController {

  constructor(
    private readonly courseService: CourseService,
  ) {}

  @Get()
  getAllCourses() {
    return this.courseService.getAllCourses();
  }

  @Get(':id')
  getCourseById(@Param('id') id: string) {
    return this.courseService.getCourseById(id);
  }

  @Post()
  createCourse(@Body() dto: CreateCourseDto) {
    return this.courseService.createCourse(dto);
  }

  @Put(':id')
  updateCourse(
    @Param('id') id: string,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.courseService.updateCourse(id, dto);
  }

  @Patch(':id')
  patchCourse(
    @Param('id') id: string,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.courseService.patchCourse(id, dto);
  }


@Post(':id/upload')
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './src/uploads',
      filename: (req, file, callback) => {
        const uniqueName =
          Date.now() + '-' + file.originalname;

        callback(null, uniqueName);
      },
    }),

    fileFilter: (req, file, callback) => {

      const allowedExtensions =
        /\.(jpg|jpeg|png|pdf)$/;

      if (!allowedExtensions.test(file.originalname)) {

        return callback(
          new BadRequestException(
            'Only JPG, JPEG, PNG and PDF files are allowed.',
          ),
          false,
        );
      }

      callback(null, true);
    },

    limits: {
      fileSize: 2 * 1024 * 1024,
    },
  }),
)
uploadCourseMaterial(
  @Param('id') id: string,
  @UploadedFile() file: Express.Multer.File,
) {
  return this.courseService.uploadCourseMaterial(
    id,
    file,
  );
}



  @Delete(':id')
  deleteCourse(@Param('id') id: string) {
    return this.courseService.deleteCourse(id);
  }

}