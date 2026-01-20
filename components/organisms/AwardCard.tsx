"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Trophy, Heart, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardImage,
  CardTitle,
  CardDescription,
} from "@/components/molecules/Card";

export interface AwardCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: "student" | "alumni";
  authorName: string;
  authorAvatar?: string;
  votesCount: number;
  isVoted?: boolean;
  onVote?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  className?: string;
}

export function AwardCard({
  id,
  title,
  description,
  imageUrl,
  category,
  authorName,
  authorAvatar,
  votesCount,
  isVoted = false,
  onVote,
  onViewDetails,
  className,
}: AwardCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);

  const categoryLabels = {
    student: "Etudiant",
    alumni: "Alumni",
  };

  return (
    <Card
      as="article"
      variant="elevated"
      padding="none"
      className={cn("group overflow-hidden", className)}
      animateOnHover
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative">
        <CardImage
          src={imageUrl}
          alt={`Image du projet ${title}`}
          aspectRatio="video"
        />

        {/* Category Badge */}
        <div className="absolute left-3 top-3">
          <Badge variant={category} size="md">
            {categoryLabels[category]}
          </Badge>
        </div>

        {/* Votes Badge */}
        <motion.div
          className="absolute right-3 top-3"
          animate={{ scale: isVoted ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Badge
            variant={isVoted ? "award" : "secondary"}
            size="md"
            icon={<Heart className={cn("h-3 w-3", isVoted && "fill-current")} />}
          >
            {votesCount}
          </Badge>
        </motion.div>

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Content Section */}
      <CardHeader className="p-4 pb-2">
        <CardTitle as="h3" className="line-clamp-2 text-lg">
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4">
        {/* Author */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-muted">
            {authorAvatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={authorAvatar}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <User className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            )}
          </div>
          <span className="text-sm text-muted-foreground">{authorName}</span>
        </div>
      </CardContent>

      <CardFooter className="gap-2 p-4 pt-4">
        <Button
          variant={isVoted ? "secondary" : "award"}
          size="sm"
          className="flex-1"
          onClick={() => onVote?.(id)}
          leftIcon={
            <Heart
              className={cn("h-4 w-4", isVoted && "fill-current")}
              aria-hidden="true"
            />
          }
          aria-pressed={isVoted}
        >
          {isVoted ? "Vote" : "Voter"}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onViewDetails?.(id)}
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          aria-label={`Voir les details du projet ${title}`}
        >
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}

// Skeleton version for loading states
export function AwardCardSkeleton() {
  return (
    <Card variant="elevated" padding="none" className="overflow-hidden">
      <div className="aspect-video animate-pulse bg-muted" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        </div>
        <div className="flex items-center gap-2 pt-2">
          <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="flex gap-2 p-4 pt-0">
        <div className="h-9 flex-1 animate-pulse rounded-lg bg-muted" />
        <div className="h-9 w-24 animate-pulse rounded-lg bg-muted" />
      </div>
    </Card>
  );
}
