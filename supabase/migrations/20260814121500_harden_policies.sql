revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

drop policy "admins settings" on public.site_settings;
create policy "admins update settings" on public.site_settings for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy "admins articles" on public.articles;
create policy "admins insert articles" on public.articles for insert to authenticated with check (public.is_admin());
create policy "admins update articles" on public.articles for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete articles" on public.articles for delete to authenticated using (public.is_admin());

drop policy "admins projects" on public.projects;
create policy "admins insert projects" on public.projects for insert to authenticated with check (public.is_admin());
create policy "admins update projects" on public.projects for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete projects" on public.projects for delete to authenticated using (public.is_admin());

drop policy "admins team" on public.team_members;
create policy "admins insert team" on public.team_members for insert to authenticated with check (public.is_admin());
create policy "admins update team" on public.team_members for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete team" on public.team_members for delete to authenticated using (public.is_admin());

drop policy "admins partners" on public.partners;
create policy "admins insert partners" on public.partners for insert to authenticated with check (public.is_admin());
create policy "admins update partners" on public.partners for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete partners" on public.partners for delete to authenticated using (public.is_admin());

drop policy "admins inquiries" on public.inquiries;
create policy "admins read inquiries" on public.inquiries for select to authenticated using (public.is_admin());
create policy "admins update inquiries" on public.inquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete inquiries" on public.inquiries for delete to authenticated using (public.is_admin());
