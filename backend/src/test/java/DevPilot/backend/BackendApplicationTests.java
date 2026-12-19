package DevPilot.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		"spring.datasource.url=jdbc:h2:mem:devpilot-test;MODE=PostgreSQL;DB_CLOSE_DELAY=-1",
		"spring.datasource.driver-class-name=org.h2.Driver",
		"spring.datasource.username=sa",
		"spring.datasource.password=",
		"spring.security.oauth2.client.registration.github.client-id=test-client-id",
		"spring.security.oauth2.client.registration.github.client-secret=test-client-secret",
		"spring.ai.google.genai.api-key=test-api-key",
		"spring.ai.google.genai.embedding.api-key=test-api-key",
		"app.token-encryptor-password=test-password",
		"app.token-encryptor-salt=deadbeefdeadbeef"
})
class BackendApplicationTests {

	@Test
	void contextLoads() {
	}

}
