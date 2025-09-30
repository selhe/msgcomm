/**
 * @author Selena He
 */
package com.gmu.msgcomm;
import java.time.LocalDateTime;

/**
 * Message object.
 */
public class Message{
    private Long id;
    private String sender;
    private String content;
    private LocalDateTime timestamp;

    //Constructor
    public Message(Long id, String sender, String content){
        this.id = id;
        this.sender = sender;
        this.content = content;
        this.timestamp = LocalDateTime.now();
    }

    public Long getId(){return id;}
    public void setId(Long id) {this.id = id;}

    public String getSender(){return sender;}
    public void setSender(String sender){this.sender = sender;}

    public String getContent(){return content;}
    public void setContent(String content){this.content = content;}

    public LocalDateTime getTimestamp(){return timestamp;}
    public void setTimeStamp(LocalDateTime timestamp){this.timestamp = timestamp;}
}


