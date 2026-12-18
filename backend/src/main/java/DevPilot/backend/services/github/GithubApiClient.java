package DevPilot.backend.services.github;

import java.util.List;
import java.util.Map;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@Service
public class GithubApiClient {
    private static final String API_BASE = "https://api.github.com";
    private static final ParameterizedTypeReference<List<Map<String, Object>>> LIST_MAP =
            new ParameterizedTypeReference<>() {};
    private static final ParameterizedTypeReference<Map<String, Object>> MAP =
            new ParameterizedTypeReference<>() {};

    private final RestClient restClient;

    public GithubApiClient(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder.baseUrl(API_BASE).build();
    }

    private RestClient client(String accessToken) {
        return restClient.mutate()
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken)
                .defaultHeader(HttpHeaders.ACCEPT, "application/vnd.github+json")
                .defaultHeader("X-GitHub-Api-Version", "2022-11-28")
                .defaultHeader(HttpHeaders.USER_AGENT, "DevPilot")
                .build();
    }

    public List<GithubRepository> listRepositories(String accessToken) {
        return client(accessToken).get()
                .uri(uriBuilder -> uriBuilder
                        .path("/user/repos")
                        .queryParam("affiliation", "owner,collaborator,organization_member")
                        .queryParam("per_page", 100)
                        .queryParam("sort", "updated")
                        .build())
                .header("Authorization", "Bearer " + accessToken)
                .retrieve()
                .body(new ParameterizedTypeReference<>() {});
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record GithubRepository(
            @JsonProperty("id") long id,
            @JsonProperty("name") String name,
            @JsonProperty("full_name") String fullName,
            @JsonProperty("private") boolean privateRepository,
            @JsonProperty("owner") Owner owner,
            @JsonProperty("default_branch") String defaultBranch,
            @JsonProperty("language") String language,
            @JsonProperty("html_url") String htmlUrl,
            @JsonProperty("description") String description) {

        @JsonIgnoreProperties(ignoreUnknown = true)
        public record Owner(@JsonProperty("login") String login) {
        }
    }
}