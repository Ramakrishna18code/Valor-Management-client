package com.valorlift.service;

import com.valorlift.entity.AmcContract;
import com.valorlift.entity.Notification;
import com.valorlift.entity.User;
import com.valorlift.repository.NotificationRepository;
import com.valorlift.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    public void sendAmcExpiryAlert(AmcContract contract) {
        List<User> adminUsers = userRepository.findByRole(User.UserRole.ADMIN);
        List<User> amcManagers = userRepository.findByRole(User.UserRole.AMC_MANAGER);

        for (User admin : adminUsers) {
            Notification notification = Notification.builder()
                    .user(admin)
                    .title("AMC Expiry Alert")
                    .message("AMC contract " + contract.getContractNumber() + " for " + contract.getClient().getCompanyName() + " is expiring on " + contract.getAmcEndDate())
                    .notificationType(Notification.NotificationType.AMC_EXPIRY)
                    .relatedEntityType("AMC_CONTRACT")
                    .relatedEntityId(contract.getId())
                    .isRead(false)
                    .build();

            notificationRepository.save(notification);
        }

        for (User amcManager : amcManagers) {
            Notification notification = Notification.builder()
                    .user(amcManager)
                    .title("AMC Expiry Alert")
                    .message("AMC contract " + contract.getContractNumber() + " for " + contract.getClient().getCompanyName() + " is expiring on " + contract.getAmcEndDate())
                    .notificationType(Notification.NotificationType.AMC_EXPIRY)
                    .relatedEntityType("AMC_CONTRACT")
                    .relatedEntityId(contract.getId())
                    .isRead(false)
                    .build();

            notificationRepository.save(notification);
        }
    }

    public void sendBreakdownAssignmentAlert(String ticketNumber, Long technicianId, Long breakdownId) {
        User technician = userRepository.findById(technicianId).orElse(null);
        if (technician != null) {
            Notification notification = Notification.builder()
                    .user(technician)
                    .title("Breakdown Assignment")
                    .message("You have been assigned to breakdown ticket: " + ticketNumber)
                    .notificationType(Notification.NotificationType.BREAKDOWN_ASSIGNED)
                    .relatedEntityType("BREAKDOWN")
                    .relatedEntityId(breakdownId)
                    .isRead(false)
                    .build();

            notificationRepository.save(notification);
        }
    }

    public void sendInstallationUpdate(String projectName, String message, Long installationId) {
        List<User> adminUsers = userRepository.findByRole(User.UserRole.ADMIN);
        List<User> installationManagers = userRepository.findByRole(User.UserRole.INSTALLATION_MANAGER);

        for (User admin : adminUsers) {
            Notification notification = Notification.builder()
                    .user(admin)
                    .title("Installation Update")
                    .message("Project " + projectName + ": " + message)
                    .notificationType(Notification.NotificationType.INSTALLATION_UPDATE)
                    .relatedEntityType("INSTALLATION")
                    .relatedEntityId(installationId)
                    .isRead(false)
                    .build();

            notificationRepository.save(notification);
        }

        for (User installationManager : installationManagers) {
            Notification notification = Notification.builder()
                    .user(installationManager)
                    .title("Installation Update")
                    .message("Project " + projectName + ": " + message)
                    .notificationType(Notification.NotificationType.INSTALLATION_UPDATE)
                    .relatedEntityType("INSTALLATION")
                    .relatedEntityId(installationId)
                    .isRead(false)
                    .build();

            notificationRepository.save(notification);
        }
    }

    public Page<Notification> getUserNotifications(Long userId, Pageable pageable) {
        return notificationRepository.findByUserId(userId, pageable);
    }

    public Page<Notification> getUnreadNotifications(Long userId, Pageable pageable) {
        return notificationRepository.findByUserIdAndIsReadFalse(userId, pageable);
    }

    public long getUnreadCount(Long userId) {
        return notificationRepository.countUnreadNotifications(userId);
    }

    public List<Notification> getRecentUnreadNotifications(Long userId) {
        return notificationRepository.findRecentUnreadNotifications(userId);
    }

    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId).orElse(null);
        if (notification != null) {
            notification.setIsRead(true);
            notification.setReadAt(LocalDateTime.now());
            notificationRepository.save(notification);
        }
    }

    public void markAllAsRead(Long userId) {
        Page<Notification> notifications = notificationRepository.findByUserIdAndIsReadFalse(userId, Pageable.unpaged());
        for (Notification notification : notifications.getContent()) {
            notification.setIsRead(true);
            notification.setReadAt(LocalDateTime.now());
            notificationRepository.save(notification);
        }
    }

    public void deleteNotification(Long notificationId) {
        notificationRepository.deleteById(notificationId);
    }
}
