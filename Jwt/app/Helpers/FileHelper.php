<?php

class FileHelper
{
    // Upload a file to the specified destination path and return the file name 
    public static function UploadFile($file, $destinationPath)
    {
        $fileName = time() . '.' . $file->getClientOriginalExtension();
        $file->move(public_path($destinationPath), $fileName);
        return $fileName;
    }
    // Delete a file at the specified file path
    public static function DeleteFile($filePath)
    {
        if (file_exists(public_path($filePath))) {
            unlink(public_path($filePath));
            return true;
        }
        return false;
    }
}
