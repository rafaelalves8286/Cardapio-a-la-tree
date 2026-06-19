import { Injectable, inject } from '@angular/core';
import { FirebaseStorage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private storage = inject(FirebaseStorage);

  async uploadImagem(file: File, pasta = 'produtos'): Promise<string> {
    const caminho = `${pasta}/${Date.now()}-${file.name}`;
    const arquivoRef = ref(this.storage, caminho);
    await uploadBytes(arquivoRef, file);
    return getDownloadURL(arquivoRef);
  }
}
