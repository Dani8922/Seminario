import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { DeepSeekService } from '../../services/deepseek.service'; // Cambiado a DeepSeek

type ChatMsg = { from: 'user' | 'bot'; text: string };

// Tipos para DeepSeek
type DeepSeekRole = 'user' | 'assistant'; // DeepSeek usa 'assistant' en lugar de 'model'
interface DeepSeekMessage {
  role: DeepSeekRole;
  content: string; // DeepSeek usa 'content' en lugar de 'parts'
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat-deepseek.component.html',
  styleUrls: ['./chat-deepseek.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ChatdeepseekComponent {
  input = '';
  sending = false;

  // Mensajes para mostrar en la interfaz
  messages: ChatMsg[] = [
    { from: 'bot', text: 'Hola soy DeepSeek, ¿en qué te puedo ayudar?' },
  ];

  // Conversación en formato DeepSeek API
  conversation: DeepSeekMessage[] = [
    { role: 'assistant', content: 'Hola soy DeepSeek, ¿en qué te puedo ayudar?' }
  ];

  constructor(private deepSeek: DeepSeekService) { } // Cambiado a deepSeek

  send() {
    const text = this.input.trim();
    if (!text || this.sending) return;

    this.sending = true;
    this.input = '';

    // Agregar mensaje del usuario a la interfaz
    this.messages.push({ from: 'user', text });

    // Agregar mensaje del usuario a la conversación (formato DeepSeek)
    this.conversation.push({ role: 'user', content: text });

    // Llamar al servicio DeepSeek
    this.deepSeek
      .generateReply(this.conversation)
      .pipe(finalize(() => (this.sending = false)))
      .subscribe({
        next: (reply) => {
          const safeReply = (reply ?? '').trim() || '...';

          // Agregar respuesta del bot a la interfaz
          this.messages.push({ from: 'bot', text: safeReply });

          // Agregar respuesta del bot a la conversación (formato DeepSeek)
          this.conversation.push({
            role: 'assistant',
            content: safeReply
          });
        },
        error: (err) => {
          console.error('Error DeepSeek:', err);

          const errorMsg = 'Ocurrió un error llamando a DeepSeek. Revisa la consola y tu API Key';
          
          // Mostrar mensaje de error en la interfaz
          this.messages.push({ from: 'bot', text: errorMsg });

          // Agregar mensaje de error a la conversación
          this.conversation.push({
            role: 'assistant',
            content: errorMsg
          });
        }
      });
  }

  // Método opcional para limpiar el chat
  clearChat() {
    this.messages = [
      { from: 'bot', text: 'Hola soy DeepSeek, ¿en qué te puedo ayudar?' }
    ];
    this.conversation = [
      { role: 'assistant', content: 'Hola soy DeepSeek, ¿en qué te puedo ayudar?' }
    ];
    this.input = '';
  }

  trackByIndex(i: number) {
    return i;
  }
}
