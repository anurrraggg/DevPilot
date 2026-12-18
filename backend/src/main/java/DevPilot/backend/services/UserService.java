package DevPilot.backend.services;

import java.util.Map;
import java.util.UUID;

import org.springframework.security.crypto.encrypt.TextEncryptor;
import org.springframework.stereotype.Service;

import DevPilot.backend.entity.User;
import DevPilot.backend.exceptions.BadRequestException;
import DevPilot.backend.exceptions.NotFoundException;
import DevPilot.backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final TextEncryptor tokenEncryptor;

    @Transactional
    public User requiredById(UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found with id " + id));
    }

    public String decryptAccessToken(User user) {
        return tokenEncryptor.decrypt(user.getAccessToken());
    }

    @Transactional
    public User upsertFromGitHub(Map<String, Object> attributes, String accessToken, String scopes) {
        Long githubId = toLong(attributes.get("id"));

        Object usernameAttribute = attributes.get("login");
        if (!(usernameAttribute instanceof String githubUsername) || githubUsername.isBlank()) {
            throw new BadRequestException("GitHub user profile is missing a username");
        }

        Object displayNameAttribute = attributes.get("name");
        String displayName = displayNameAttribute instanceof String name && !name.isBlank()
                ? name
                : githubUsername;
        String avatarUrl = attributes.get("avatar_url") instanceof String url ? url : null;

        User user = userRepository.findByGithubId(githubId).orElseGet(User::new);
        user.setGithubId(githubId);
        user.setGithubUsername(githubUsername);
        user.setDisplayName(displayName);
        user.setAvatarUrl(avatarUrl);
        user.setAccessToken(tokenEncryptor.encrypt(accessToken));
        user.setTokenScopes(scopes);

        return userRepository.save(user);
    }

    private Long toLong(Object value) {
        if (value instanceof Number number) {
            return number.longValue();
        }
        if (value instanceof String string) {
            try {
                return Long.valueOf(string);
            } catch (NumberFormatException exception) {
                throw new BadRequestException("GitHub user profile contains an invalid id", exception);
            }
        }
        throw new BadRequestException("GitHub user profile is missing a numeric id");
    }
}
