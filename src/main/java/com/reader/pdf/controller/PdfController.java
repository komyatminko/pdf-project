package com.reader.pdf.controller;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

@Controller
public class PdfController {
	
	String savedPath = "";
	@GetMapping("/")
	public String home() {
		return "upload";
	}

	@GetMapping("/bytes")
    public ResponseEntity<byte[]> getPdfBytes() throws IOException {
        File file = new File("C:/Users/myatminko/workspace/PDF files/" + savedPath);

        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }

        byte[] fileContent = Files.readAllBytes(file.toPath());

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .body(fileContent);
    }
	
	@PostMapping("/upload")
	public String handleUpload(@RequestParam("file") MultipartFile file) throws IOException {
		this.savedPath = savePdf(file);

		return "result";
	}
	
	public String savePdf(MultipartFile file) throws IOException {
	    String fileName = file.getOriginalFilename();
	    String basePath = "C:/Users/myatminko/workspace/PDF files"; 
	    
	    Path uploadPath = Paths.get(basePath);
	    if (!Files.exists(uploadPath)) {
	        Files.createDirectories(uploadPath); 
	    }

	    Path filePath = uploadPath.resolve(fileName);
	    try (InputStream inputStream = file.getInputStream()) {
	        Files.copy(inputStream, filePath, StandardCopyOption.REPLACE_EXISTING);
	    }

	    return fileName;
	}  


}

