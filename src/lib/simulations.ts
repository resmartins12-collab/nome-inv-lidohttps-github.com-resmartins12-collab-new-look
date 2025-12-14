import { supabase } from './supabase';

// Salvar simulação no histórico
export async function saveSimulation(
  userId: string,
  userPhotoUrl: string,
  clothingPhotoUrl: string,
  resultPhotoUrl: string
) {
  const { data, error } = await supabase
    .from('simulations')
    .insert({
      user_id: userId,
      user_photo_url: userPhotoUrl,
      clothing_photo_url: clothingPhotoUrl,
      result_photo_url: resultPhotoUrl,
    })
    .select()
    .single();
  
  return { data, error };
}

// Obter histórico de simulações
export async function getSimulations(userId: string) {
  const { data, error } = await supabase
    .from('simulations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  return { data, error };
}

// Deletar simulação
export async function deleteSimulation(simulationId: string) {
  const { error } = await supabase
    .from('simulations')
    .delete()
    .eq('id', simulationId);
  
  return { error };
}

// Upload de imagem para o Supabase Storage
export async function uploadImage(file: File, bucket: string, path: string) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });
  
  if (error) return { url: null, error };
  
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path);
  
  return { url: publicUrl, error: null };
}

// Deletar imagem do storage
export async function deleteImage(bucket: string, path: string) {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([path]);
  
  return { error };
}
