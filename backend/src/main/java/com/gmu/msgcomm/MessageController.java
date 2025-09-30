package com.gmu.msgcomm;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/messages")
public class MessageController{
    private List<Message> messages = new ArrayList<>();
    private Long nextId = 1L;

    @GetMapping
    public List<Message> getMessages(){
        return messages;
    }

    @PostMapping
    public Message createMessage(@RequestBody Message messageRequest){
        Message message = new Message(nextId++, messageRequest.getSender(), messageRequest.getContent());
        this.messages.add(message);
        return message;
    }

}