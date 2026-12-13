import com.itxinfei.iot.ItxinfeiIotApplication;
import com.itxinfei.iot.entity.AdminEntity;
import com.itxinfei.iot.mapper.AdminMapper;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.junit4.SpringRunner;

import jakarta.annotation.Resource;

@SpringBootTest(classes = ItxinfeiIotApplication.class)
@RunWith(SpringRunner.class)
public class TestAdmin {


    @Resource
    private AdminMapper adminMapper;

    /**
     * 数据库没有用户，新建一个。admin admin
     */
    @Test
    public void addUser() {
        BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
        String admin = passwordEncoder.encode("admin");
        AdminEntity user = new AdminEntity();
        user.setLoginName("admin");
        user.setPassword(admin);

        System.out.println(user.getPassword());
        adminMapper.insert(user);
    }
}
