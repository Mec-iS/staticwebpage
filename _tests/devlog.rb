# Run after building the site: bundle exec ruby _tests/devlog.rb [destination]
require "rexml/document"
require "cgi"
require "uri"

site = ARGV.fetch(0, "_site")
feed = REXML::Document.new(File.read(File.join(site, "feed.xml")))
recent = feed.get_elements("rss/channel/item/link").first(3).map { |link| URI(link.text).path }
abort "No posts in the feed" if recent.empty?

def devlog_entries(html)
  section = html.split('id="devlog"', 2).fetch(1).split("</section>", 2).first
  section.scan(/<a class="entry\b[^"]*" href="([^"]+)">(.*?)<\/a>/m)
end

home = File.read(File.join(site, "index.html"))
writing = File.read(File.join(site, "blog/index.html"))
title = feed.elements["rss/channel/item/title"].text.tr("_", " ")
{ "Writing" => writing, "Home" => home }.each do |name, page|
  entries = devlog_entries(page)
  urls = entries.map(&:first)
  abort "#{name} DevLog is out of date" unless urls.first(3) == recent && urls.uniq == urls
  abort "#{name} has the wrong latest title" unless CGI.unescapeHTML(entries.first.last).include?(title)
end
abort "Home button is out of date" unless home[/<a class="solid" href="([^"]+)"/, 1] == recent.first
puts "Both DevLogs and the home button match the latest posts in the feed."
