package mjl.folderw.backend;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class BackendRestController {

    @GetMapping(value = "/api/mapFolder", params="folderName")
    public void receiveFrontend(@RequestParam String folderName){
        System.out.println("Backend got: " + folderName);
    }
}
