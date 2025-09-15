package main

import (
	"context"
	"log"
	"time"

	"github.com/gorilla/websocket"
)
func ConnectAndLog(wsURL string) error {
	log.Println("ws: dialing", wsURL)

	c, _, err := websocket.DefaultDialer.Dial(wsURL, nil)
	if err != nil {
		return err
	}
	defer c.Close()
	log.Println("ws: Connected")

	for {
		_, msg, err := c.ReadMessage()
		if err != nil {
			return  err
		}
		log.Printf("ws: got message %s\n", msg)
	}
}


func ConnectAndStream(ctx context.Context, wsURL string, out chan<- []byte ){
	for{
		select {
		case <-ctx.Done():
			return
		default:
		}

		log.Println("ws: dialing", wsURL)
		c, _, err := websocket.DefaultDialer.Dial(wsURL, nil)
		if err != nil {
			log.Println("ws dial error:", err)
			time.Sleep(2 * time.Second)
			continue
		}
		log.Println("ws: Connected")

		for {
			_, msg, err := c.ReadMessage()
			if err != nil {
				log.Println("ws read error:", err)
				c.Close()
				break
			}
			out <-msg
		}

		time.Sleep(2* time.Second)
	}
}



// package main

// import (
// 	"context"
// 	"log"
// 	"time"

// 	"github.com/gorilla/websocket"
// )

// // ConnectAndStream dials the given wsURL and writes incoming messages to out channel.
// // It reconnects on errors with exponential-ish backoff. It returns when ctx is cancelled.
// func ConnectAndStream(ctx context.Context, wsURL string, out chan<- []byte) {
//     backoff := 2 * time.Second

//     for {
//         select {
//         case <-ctx.Done():
//             log.Println("ws: ctx canceled, exiting connect loop")
//             return
//         default:
//         }

//         log.Println("ws: dialing", wsURL)
//         c, _, err := websocket.DefaultDialer.Dial(wsURL, nil)
//         if err != nil {
//             log.Printf("ws: dial error: %v — retrying in %s\n", err, backoff)
//             time.Sleep(backoff)
//             backoff *= 2
//             if backoff > time.Minute {
//                 backoff = time.Minute
//             }
//             continue
//         }

//         // reset backoff after success
//         backoff = 2 * time.Second
//         log.Println("ws: connected")

//         // read loop
//         for {
//             _, msg, err := c.ReadMessage()
//             if err != nil {
//                 log.Printf("ws: read error: %v\n", err)
//                 _ = c.Close()
//                 break
//             }

//             // try to send; if ctx closed, return
//             select {
//             case out <- msg:
//             case <-ctx.Done():
//                 _ = c.Close()
//                 return
//             case <-time.After(5 * time.Second):
//                 // consumer slow - drop to avoid blocking forever
//                 log.Println("ws: consumer slow, dropping message")
//             }
//         }

//         // small delay before reconnect
//         time.Sleep(2 * time.Second)
//     }
// }
