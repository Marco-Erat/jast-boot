package com.jast.service;

import com.jast.entity.Message;
import java.util.List;
import java.util.Optional;

public interface MessageService {
    List<Message> getAllMessages();
    Optional<Message> getMessageById(Long id);
    Message createMessage(String content);
    Message updateMessage(Long id, String content);
    void deleteMessage(Long id);
}
