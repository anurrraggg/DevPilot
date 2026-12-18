package DevPilot.backend.dto;

import java.time.Instant;
import java.util.UUID;

import DevPilot.backend.entity.IndexStatus;

public record RepositoryResponse(
        UUID id,
        Long githubRepoId,
        String owner,
        String name,
        String fullName,
        boolean isPrivate,
        String defaultBranch,
        String language,
        String htmlUrl,
        String description,
        IndexStatus indexStatus,
        int chunkCount,
        int fileTotal,
        int filesProcessed,
        Instant indexedAt,
        String errorMessage) {
}
